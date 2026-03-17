<?php
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/mail_send.php';
require_once __DIR__ . '/sheets_proxy.php';

// CORS
header('Access-Control-Allow-Origin: ' . CORS_ALLOWED_ORIGIN);
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(204); exit;
}

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  echo json_encode(['ok' => false, 'error' => 'Método no permitido']); exit;
}

// Soportar JSON y form-urlencoded
$raw = file_get_contents('php://input');
$input = [];
if (!empty($raw)) {
  $tmp = json_decode($raw, true);
  if (json_last_error() === JSON_ERROR_NONE) $input = $tmp;
}
if (empty($input)) $input = $_POST;

// Validación mínima + saneo
$nombre  = trim($input['nombre']  ?? '');
$email   = trim($input['email']   ?? '');
$tel     = trim($input['tel']     ?? '');
$mensaje = trim($input['mensaje'] ?? '');

if ($nombre === '' || $email === '' || $mensaje === '') {
  http_response_code(400);
  echo json_encode(['ok' => false, 'error' => 'Campos requeridos: nombre, email, mensaje']); exit;
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
  http_response_code(400);
  echo json_encode(['ok' => false, 'error' => 'Email inválido']); exit;
}

$data = [
  'nombre'  => $nombre,
  'email'   => $email,
  'tel'     => $tel,
  'mensaje' => $mensaje,
  'ip'      => $_SERVER['REMOTE_ADDR'] ?? '',
  'ua'      => $_SERVER['HTTP_USER_AGENT'] ?? '',
  'fecha'   => date('Y-m-d H:i:s'),
];

// 1) Enviar mail
$mailRes = enviarCorreoSMTP($data);

// 2) Enviar a Google Sheets (Apps Script)
$sheetsRes = enviarAGoogleSheets($data);

$ok = $mailRes['ok'] && $sheetsRes['ok'];
$status = [
  'mail'   => $mailRes,
  'sheets' => $sheetsRes,
];

http_response_code($ok ? 200 : 502);
echo json_encode(['ok' => $ok, 'status' => $status], JSON_UNESCAPED_UNICODE);
