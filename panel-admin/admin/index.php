<?php
session_start();
$config = require __DIR__ . '/.env.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if ($_POST['user'] === $config['USER'] && $_POST['pass'] === $config['PASS']) {
        $_SESSION['auth'] = true;
        header('Location: panel.php');
        exit;
    } else {
        $error = "Usuario o contraseña incorrectos.";
    }
}
?>

<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Login Panel Tarifas</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body class="bg-dark text-light">
  <div class="container py-5">
    <div class="row justify-content-center">
      <div class="col-md-5">
        <div class="card shadow-lg p-4">
          <h4 class="text-center mb-4">Panel de Tarifas</h4>
          <?php if (isset($error)) echo "<div class='alert alert-danger'>$error</div>"; ?>
          <form method="POST">
            <input class="form-control mb-3" name="user" placeholder="Usuario" required>
            <input class="form-control mb-3" type="password" name="pass" placeholder="Contraseña" required>
            <button class="btn btn-primary w-100">Ingresar</button>
          </form>
        </div>
      </div>
    </div>
  </div>
</body>
</html>
