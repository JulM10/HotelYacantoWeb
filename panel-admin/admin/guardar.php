<?php
session_start();
if (!isset($_SESSION['auth'])) {
    header('Location: index.php');
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $jsonData = json_encode($_POST, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
    file_put_contents('../data/tarifas.json', $jsonData);
    header('Location: panel.php?ok=1');
    exit;
}
