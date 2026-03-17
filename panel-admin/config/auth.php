<?php
session_start();

$config = require __DIR__ . '/../admin/.env.php';


if (!isset($_SESSION['auth'])) {
    header('Location: index.php');
    exit;
}
