<?php
// Seguridad: si podés, mové estos valores a variables de entorno (.env) y léelos con getenv().

// === SMTP (Zoho/Ferozo) ===
define('SMTP_HOST', 'c1891126.ferozo.com');
define('SMTP_PORT', 465);
define('SMTP_SECURE', 'ssl'); // 'ssl' para 465
define('SMTP_USER', 'smtp@hotelyacanto.com');
define('SMTP_PASS', 'YEJp*Wy2iU');
define('MAIL_FROM', 'smtp@hotelyacanto.com');
define('MAIL_FROM_NAME', 'Hotel Yacanto - Web');
define('MAIL_TO', 'info@hotelyacanto.com');

// === Apps Script WebApp (reemplazá por TU URL de despliegue) ===
// Ejemplo: https://script.google.com/macros/s/AKfycbx.../exec
define('APPS_SCRIPT_URL', 'https://script.google.com/macros/s/AKfycbxDGZF1iiLDvhT1-7UKrt5BTo0KSbSwra1Z1YVF7wVyQ_n7s1qSBTbTaIUXIuZGh81-/exec');

// === CORS (ajustá a tu dominio de front) ===
define('CORS_ALLOWED_ORIGIN', 'https://pruebas.hotelyacanto.com'); // o el dominio donde corre tu front
