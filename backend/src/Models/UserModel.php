<?php

class UserModel {
    private PDO $db;

    public function __construct() {
        $this->db = Database::getConnection();
    }

    public function findByEmail(string $email): ?array {
        $stmt = $this->db->prepare('SELECT * FROM users WHERE email = :email');
        $stmt->execute(['email' => $email]);
        $user = $stmt->fetch();
        return $user ?: null;
    }

    public function findById(int $id): ?array {
        $stmt = $this->db->prepare('SELECT id, name, email, created_at FROM users WHERE id = :id');
        $stmt->execute(['id' => $id]);
        $user = $stmt->fetch();
        return $user ?: null;
    }

    public function create(string $name, string $email, string $password): ?array {
        // Vérifie si l'email existe déjà
        if ($this->findByEmail($email)) return null;

        $hash = password_hash($password, PASSWORD_BCRYPT);

        $stmt = $this->db->prepare(
            'INSERT INTO users (name, email, password) VALUES (:name, :email, :password) RETURNING id, name, email, created_at'
        );
        $stmt->execute(['name' => $name, 'email' => $email, 'password' => $hash]);
        return $stmt->fetch();
    }

    // --- Gestion des sessions ---

    public function createSession(int $userId): string {
        $sessionId = bin2hex(random_bytes(64)); // ID unique et sécurisé
        $expiresAt = date('Y-m-d H:i:s', time() + 3600);

        $stmt = $this->db->prepare(
            'INSERT INTO sessions (id, user_id, expires_at) VALUES (:id, :user_id, :expires_at)'
        );
        $stmt->execute(['id' => $sessionId, 'user_id' => $userId, 'expires_at' => $expiresAt]);

        return $sessionId;
    }

    public function findSession(string $sessionId): ?array {
        $stmt = $this->db->prepare(
            'SELECT s.*, u.name, u.email 
             FROM sessions s 
             JOIN users u ON s.user_id = u.id 
             WHERE s.id = :id AND s.expires_at > NOW()'
        );
        $stmt->execute(['id' => $sessionId]);
        $session = $stmt->fetch();
        return $session ?: null;
    }

    public function deleteSession(string $sessionId): void {
        $stmt = $this->db->prepare('DELETE FROM sessions WHERE id = :id');
        $stmt->execute(['id' => $sessionId]);
    }
}