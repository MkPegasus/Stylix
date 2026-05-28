<?php

class AuthController {
    private UserModel $userModel;
    private JwtService $jwtService;

    public function __construct() {
        $this->userModel  = new UserModel();
        $this->jwtService = new JwtService();
    }

    // POST /auth/register
    public function register(): void {
        $data = json_decode(file_get_contents('php://input'), true);

        if (empty($data['name']) || empty($data['email']) || empty($data['password'])) {
            http_response_code(400);
            echo json_encode(['error' => 'Tous les champs sont requis']);
            return;
        }

        $user = $this->userModel->create($data['name'], $data['email'], $data['password']);

        if (!$user) {
            http_response_code(409); // Conflict
            echo json_encode(['error' => 'Cet email est déjà utilisé']);
            return;
        }

        http_response_code(201);
        echo json_encode(['message' => 'Compte créé avec succès', 'user' => $user]);
    }

    // POST /auth/login/jwt
    public function loginJwt(): void {
        $data = json_decode(file_get_contents('php://input'), true);

        $user = $this->userModel->findByEmail($data['email'] ?? '');

        if (!$user || !password_verify($data['password'] ?? '', $user['password'])) {
            http_response_code(401);
            echo json_encode(['error' => 'Email ou mot de passe incorrect']);
            return;
        }

        // Génère le JWT avec le user_id dedans
        $token = $this->jwtService->generate(['user_id' => $user['id']]);

        echo json_encode([
            'token' => $token,
            'user'  => ['id' => $user['id'], 'name' => $user['name'], 'email' => $user['email']]
        ]);
    }

    // POST /auth/login/session
    public function loginSession(): void {
        $data = json_decode(file_get_contents('php://input'), true);

        $user = $this->userModel->findByEmail($data['email'] ?? '');

        if (!$user || !password_verify($data['password'] ?? '', $user['password'])) {
            http_response_code(401);
            echo json_encode(['error' => 'Email ou mot de passe incorrect']);
            return;
        }

        // Crée la session en BDD et envoie le cookie
        $sessionId = $this->userModel->createSession($user['id']);

        setcookie('session_id', $sessionId, [
            'expires'  => time() + 3600,
            'httponly' => true,   // inaccessible au JavaScript — sécurité XSS
            'samesite' => 'Lax',
        ]);

        echo json_encode([
            'user' => ['id' => $user['id'], 'name' => $user['name'], 'email' => $user['email']]
        ]);
    }

    // GET /auth/me/jwt
    public function meJwt(): void {
        $authHeader = $_SERVER['HTTP_AUTHORIZATION'] ?? '';

        // Extrait le token du header "Bearer <token>"
        if (!preg_match('/Bearer\s+(.+)/', $authHeader, $matches)) {
            http_response_code(401);
            echo json_encode(['error' => 'Token manquant']);
            return;
        }

        $payload = $this->jwtService->verify($matches[1]);

        if (!$payload) {
            http_response_code(401);
            echo json_encode(['error' => 'Token invalide ou expiré']);
            return;
        }

        $user = $this->userModel->findById($payload['user_id']);
        echo json_encode(['user' => $user]);
    }

    // GET /auth/me/session
    public function meSession(): void {
        $sessionId = $_COOKIE['session_id'] ?? null;

        if (!$sessionId) {
            http_response_code(401);
            echo json_encode(['error' => 'Session manquante']);
            return;
        }

        $session = $this->userModel->findSession($sessionId);

        if (!$session) {
            http_response_code(401);
            echo json_encode(['error' => 'Session invalide ou expirée']);
            return;
        }

        echo json_encode([
            'user' => ['id' => $session['user_id'], 'name' => $session['name'], 'email' => $session['email']]
        ]);
    }

    // POST /auth/logout/jwt
    public function logoutJwt(): void {
        // Avec JWT, le logout est côté client — on ne peut pas invalider le token
        // React devra juste supprimer le token du localStorage
        echo json_encode(['message' => 'Déconnecté (supprime le token côté client)']);
    }

    // POST /auth/logout/session
    public function logoutSession(): void {
        $sessionId = $_COOKIE['session_id'] ?? null;

        if ($sessionId) {
            $this->userModel->deleteSession($sessionId); // supprime en BDD
        }

        // Expire le cookie immédiatement
        setcookie('session_id', '', ['expires' => time() - 3600, 'httponly' => true]);

        echo json_encode(['message' => 'Déconnecté']);
    }
}