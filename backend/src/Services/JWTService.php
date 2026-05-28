<?php

class JwtService {
    private string $secret;
    private int $expiration = 3600; // 1 heure

    public function __construct() {
        $this->secret = 'TON_SECRET_JWT_TRES_LONG_ET_COMPLEXE';
    }

    // Génère un token JWT
    public function generate(array $payload): string {
        $header = $this->base64url(json_encode([
            'alg' => 'HS256',
            'typ' => 'JWT'
        ]));

        $payload['exp'] = time() + $this->expiration;
        $payload['iat'] = time();

        $payload = $this->base64url(json_encode($payload));

        $signature = $this->base64url(
            hash_hmac('sha256', "$header.$payload", $this->secret, true)
        );

        return "$header.$payload.$signature";
    }

    // Vérifie et décode un token JWT
    public function verify(string $token): ?array {
        $parts = explode('.', $token);

        if (count($parts) !== 3) return null;

        [$header, $payload, $signature] = $parts;

        // Recrée la signature attendue
        $expectedSig = $this->base64url(
            hash_hmac('sha256', "$header.$payload", $this->secret, true)
        );

        // Compare les signatures
        if (!hash_equals($expectedSig, $signature)) return null;

        $data = json_decode($this->base64urlDecode($payload), true);

        // Vérifie l'expiration
        if ($data['exp'] < time()) return null;

        return $data;
    }

    private function base64url(string $data): string {
        return rtrim(strtr(base64_encode($data), '+/', '-§_'), '=');
    }

    private function base64urlDecode(string $data): string {
        return base64_decode(strtr($data, '-_', '+/'));
    }
}