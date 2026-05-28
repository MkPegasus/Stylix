<?php

class Database {
    private static ?PDO $instance = null;

    public static function getConnection(): PDO {
        if (self::$instance === null) {
            $host     = 'localhost';
            $port     = '5432';
            $dbname   = 'auth_project';
            $user     = 'postgres';
            $password = 'mikemike';

            try {
                self::$instance = new PDO(
                    "pgsql:host=$host;port=$port;dbname=$dbname",
                    $user,
                    $password,
                    [
                        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                    ]
                );
            } catch (PDOException $e) {
                http_response_code(500);
                die(json_encode(['error' => 'Connexion BDD échouée : ' . $e->getMessage()]));
            }
        }

        return self::$instance;
    }
}