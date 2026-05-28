<?php

class Router {
    private array $routes = [];

    public function add(string $method, string $path, callable $handler): void {
        $this->routes[] = [
            'method'  => strtoupper($method),
            'path'    => $path,
            'handler' => $handler,
        ];
    }

    public function dispatch(string $method, string $uri): void {
        // Nettoie l'URI (enlève les query strings)
        $uri = strtok($uri, '?');

        foreach ($this->routes as $route) {
            // Convertit /auth/:id en regex
            $pattern = preg_replace('/:[a-zA-Z]+/', '([^/]+)', $route['path']);
            $pattern = '#^' . $pattern . '$#';

            if ($route['method'] === $method && preg_match($pattern, $uri, $matches)) {
                array_shift($matches); // enlève le match complet
                call_user_func_array($route['handler'], $matches);
                return;
            }
        }

        // Aucune route trouvée
        http_response_code(404);
        echo json_encode(['error' => 'Route introuvable']);
    }
}