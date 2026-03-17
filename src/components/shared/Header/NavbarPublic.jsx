import { Link } from "react-router-dom";
import "./Header.css";
import AlertsSwal from "../reutilizables/alerts/alerts";

function NavbarPublic() {
  function cerrarMenu() {
    const menu = document.getElementById("navbarContenido");
    if (menu.classList.contains("show")) {
      const collapse = new window.bootstrap.Collapse(menu, {
        toggle: false,
      });
      collapse.hide();
    }
  }
  return (
    <header>
      {/* H1 oculto para SEO */}
      <h1 className="visually-hidden">Hotel Yacanto - Sierras de Córdoba</h1>
      <nav
        className="navbar navbar-expand-lg navbar-light container sticky-top"
        role="navigation"
        aria-label="Menú principal"
      >
        <div className="container-fluid">
          {/* LOGO */}
          <Link
            className="navbar-brand"
            to="/"
            onClick={cerrarMenu}
            title="Ir a la página principal de Hotel Yacanto"
            aria-label="Hotel Yacanto - Página principal"
          >
            <img
              src="/img/identidad/Logo-con-nombre-verde.png"
              alt="Logo Hotel Yacanto"
              height="40"
              className="PC"
              loading="lazy"
              title="Hotel Yacanto"
            />
            <img
              src="/img/identidad/Logo-verde.png"
              alt="Logo Hotel Yacanto versión móvil"
              height="70"
              className="Mobile"
              loading="lazy"
              title="Hotel Yacanto"
            />
          </Link>

          {/* Botón hamburguesa mobile */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarContenido"
            aria-controls="navbarContenido"
            aria-expanded="false"
            aria-label="Abrir o cerrar menú de navegación"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Contenido del navbar */}
          <div className="collapse navbar-collapse" id="navbarContenido">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link
                  className="nav-link"
                  to="/"
                  onClick={cerrarMenu}
                  title="Ir a la página de inicio"
                  aria-label="Inicio"
                >
                  Inicio
                </Link>
              </li>
              <li className="nav-item dropdown">
                <Link
                  className="nav-link dropdown-toggle"
                  to="#"
                  id="dropdownServicios"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  aria-haspopup="true"
                  onClick={cerrarMenu}
                  title="Ver servicios del hotel"
                  aria-label="Servicios"
                >
                  Servicios
                </Link>
                <ul
                  className="dropdown-menu dropdown-menu-end"
                  aria-labelledby="dropdownServicios"
                  role="menu"
                >
                  <li className="nav-item">
                    <Link
                      className="nav-link"
                      to="/restaurante-eventos"
                      onClick={cerrarMenu}
                      title="Restaurante y eventos"
                      aria-label="Restaurante y eventos"
                    >
                      Restaurante y eventos
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link
                      className="nav-link"
                      to="/nuestras-habitaciones"
                      onClick={cerrarMenu}
                      title="Nuestras Habitaciones"
                      aria-label="Nuestras Habitaciones"
                    >
                      Nuestras Habitaciones
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link
                      className="nav-link"
                      to="/golf"
                      onClick={cerrarMenu}
                      title="Cancha de golf"
                      aria-label="Cancha de golf"
                    >
                      Cancha de golf
                    </Link>
                  </li>
                </ul>
              </li>
              <li className="nav-item">
                <Link
                  className="nav-link"
                  to="/tarifas"
                  onClick={cerrarMenu}
                  title="Ver tarifas"
                  aria-label="Tarifas"
                >
                  Tarifas
                </Link>
              </li>
              <li className="nav-item">
                <AlertsSwal
                  className="nav-link redireccion-reservas"
                  url="https://www.alojasotfware.com/reservasonline.php?quehotel=2041"
                  title="Reservar habitación en Hotel Yacanto"
                  aria-label="Reservas"
                >
                  Reservas
                </AlertsSwal>
              </li>
              <li className="nav-item">
                <Link
                  className="nav-link"
                  to="/galeria"
                  onClick={cerrarMenu}
                  title="Ir a la Galería de fotos"
                  aria-label="Galería"
                >
                  Galería
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className="nav-link"
                  to="/contacto"
                  onClick={cerrarMenu}
                  title="Ir a la página de contacto"
                  aria-label="Contacto"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default NavbarPublic;
