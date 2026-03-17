<?php
require_once __DIR__ . '/config.php';

// PHPMailer (sin composer)
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require_once __DIR__ . '/libs/PHPMailer/src/PHPMailer.php';
require_once __DIR__ . '/libs/PHPMailer/src/SMTP.php';
require_once __DIR__ . '/libs/PHPMailer/src/Exception.php';

/**
 * Envía un correo vía SMTP con PHPMailer.
 * @param array $data ['nombre','email','tel','mensaje']
 * @return array ['ok'=>bool,'error'=>string|null]
 */
function enviarCorreoSMTP(array $data): array {
  $mail = new PHPMailer(true);
  try {
    // Server settings
    $mail->isSMTP();
    $mail->Host       = SMTP_HOST;
    $mail->SMTPAuth   = true;
    $mail->Username   = SMTP_USER;
    $mail->Password   = SMTP_PASS;
    $mail->SMTPSecure = SMTP_SECURE; // 'ssl' para 465
    $mail->Port       = SMTP_PORT;
    $mail->CharSet    = 'UTF-8';

    // Remitente y destinatarios
    $mail->setFrom(MAIL_FROM, MAIL_FROM_NAME);
    $mail->addAddress(MAIL_TO);
    // Responder al email del usuario (si lo proporcionó)
    if (!empty($data['email'])) {
      $mail->addReplyTo($data['email'], $data['nombre'] ?? '');
    }

    // Contenido
    $mail->isHTML(true);
    $mail->Subject = 'Nueva consulta desde la web';
    $body  = '<h3>Datos de contacto</h3>';
    $body .= '<p><strong>Nombre:</strong> ' . htmlspecialchars($data['nombre'] ?? '') . '</p>';
    $body .= '<p><strong>Email:</strong> '  . htmlspecialchars($data['email']  ?? '') . '</p>';
    $body .= '<p><strong>Tel:</strong> '    . htmlspecialchars($data['tel']    ?? '') . '</p>';
    $body .= '<p><strong>Mensaje:</strong><br>' . nl2br(htmlspecialchars($data['mensaje'] ?? '')) . '</p>';
    $mail->Body = $body;

    $mail->AltBody =
      "Nueva consulta desde la web\n\n" .
      "Nombre: "  . ($data['nombre'] ?? '') . "\n" .
      "Email: "   . ($data['email']  ?? '') . "\n" .
      "Tel: "     . ($data['tel']    ?? '') . "\n" .
      "Mensaje:\n" . ($data['mensaje'] ?? '') . "\n";

    $mail->send();
    return ['ok' => true, 'error' => null];
  } catch (Exception $e) {
    return ['ok' => false, 'error' => $mail->ErrorInfo];
  }
}
