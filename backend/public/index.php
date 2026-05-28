<?php

// Headers CORS — autorise React (port 5173) à appeler le backend
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: http://localhost:5173');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Access-Control-Allow-Credentials: true'); // important pour les cookies (sessions)

// Preflight OPTIONS — le navigateur envoie ça avant chaque requête cross-origin
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Autoload des classes
spl_autoload_register(function (string $class) {
    $paths = [
        __DIR__ . '/../src/Controllers/' . $class . '.php',
        __DIR__ . '/../src/Models/'      . $class . '.php',
        __DIR__ . '/../src/Services/'    . $class . '.php',
        __DIR__ . '/../config/'          . $class . '.php',
        __DIR__ . '/../src/'             . $class . '.php',
    ];

    foreach ($paths as $path) {
        if (file_exists($path)) {
            require_once $path;
            return;
        }
    }
});

// Instancie le routeur et déclare les routes
$router = new Router();
$auth   = new AuthController();

$router->add('POST', '/auth/register',        [$auth, 'register']);
$router->add('POST', '/auth/login/jwt',        [$auth, 'loginJwt']);
$router->add('POST', '/auth/login/session',    [$auth, 'loginSession']);
$router->add('GET',  '/auth/me/jwt',           [$auth, 'meJwt']);
$router->add('GET',  '/auth/me/session',       [$auth, 'meSession']);
$router->add('POST', '/auth/logout/jwt',       [$auth, 'logoutJwt']);
$router->add('POST', '/auth/logout/session',   [$auth, 'logoutSession']);

// Dispatch la requête
$router->dispatch($_SERVER['REQUEST_METHOD'], $_SERVER['REQUEST_URI']);