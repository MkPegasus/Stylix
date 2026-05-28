<?php
var_dump(json_encode([
            'alg' => 'HS256',
            'typ' => 'JWT'
        ]));
echo "<br>";
$baseUrl = base64_encode(json_encode([
            'alg' => 'HS256',
            'typ' => 'JWT'
        ]));
var_dump($baseUrl);
echo "<br>";
var_dump(base64_decode($baseUrl));
echo "<br>";
$payload['exp'] = time() + 3600;
$payload['iat'] = time();
var_dump($payload);
echo "<br>";
