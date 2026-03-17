<?php
require_once __DIR__ . '/config.php';

/**
 * Envía los datos a Google Sheets por medio de Apps Script WebApp.
 * @param array $data ['nombre','email','tel','mensaje','ip','ua','fecha']
 * @return array ['ok'=>bool,'status'=>int|null,'body'=>string|null,'error'=>string|null]
 */
function enviarAGoogleSheets(array $data): array {
  $payload = json_encode($data);

  $ch = curl_init(APPS_SCRIPT_URL);
  curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
  curl_setopt($ch, CURLOPT_POST, true);
  curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'Content-Type: application/json',
  ]);
  curl_setopt($ch, CURLOPT_POSTFIELDS, $payload);
  curl_setopt($ch, CURLOPT_TIMEOUT, 20);

  $response = curl_exec($ch);
  $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
  $err      = curl_error($ch);
  curl_close($ch);

  if ($err) {
    return ['ok' => false, 'status' => null, 'body' => null, 'error' => $err];
  }

  $ok = ($httpCode >= 200 && $httpCode < 300);
  return ['ok' => $ok, 'status' => $httpCode, 'body' => $response, 'error' => $ok ? null : $response];
}
