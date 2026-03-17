<?php


ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

require_once __DIR__ . '/../config/auth.php';

$tarifas = json_decode(file_get_contents('../data/tarifas.json'), true);


?>

<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Editar Tarifas</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body class="bg-light">
  <div class="container py-4">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2 class="text-dark">Panel de Tarifas</h2>
      <a href="logout.php" class="btn btn-outline-danger">Cerrar sesión</a>
    </div>

    <?php if (isset($_GET['ok'])): ?>
      <div class="alert alert-success">Cambios guardados correctamente.</div>
    <?php endif; ?>

    <form action="guardar.php" method="POST">
      <?php foreach (['alta', 'baja'] as $temporada): ?>
        <div class="card mb-4">
          <div class="card-header bg-dark text-white">
            <h5 class="mb-0 text-uppercase">Temporada <?= ucfirst($temporada) ?></h5>
          </div>
          <div class="card-body">
            <?php foreach ($tarifas[$temporada] as $i => $tarifa): ?>
              <div class="row mb-2">
                <div class="col-md-4">
                  <input name="<?= $temporada ?>[<?= $i ?>][tipo]" class="form-control" value="<?= $tarifa['tipo'] ?>" required>
                </div>
                <div class="col-md-4">
                  <input name="<?= $temporada ?>[<?= $i ?>][estandar]" class="form-control" value="<?= $tarifa['estandar'] ?>" required>
                </div>
                <div class="col-md-4">
                  <input name="<?= $temporada ?>[<?= $i ?>][yacanto]" class="form-control" value="<?= $tarifa['yacanto'] ?>" required>
                </div>
              </div>
            <?php endforeach; ?>
          </div>
        </div>
      <?php endforeach; ?>

      <button class="btn btn-success w-100">Guardar cambios</button>
    </form>
  </div>
</body>
</html>