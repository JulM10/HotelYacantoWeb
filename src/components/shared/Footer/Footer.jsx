import { Link } from 'react-router-dom';
import './Footer.css'; // Estilos propios

function Footer() {
  return (
    <footer className="text-white pt-5 pb-4" aria-label="Pie de página Hotel Yacanto">
      <div className="container">
        <div className="row gy-4">
          {/* Columna 1: Logo + Descripción */}
          <div className="col-md-5">
            <div className="d-flex align-items-center mb-3">
              <img
                src="/img/identidad/Logo-con-nombre.png"
                alt="Logo Hotel Yacanto"
                title="Hotel Yacanto"
                height="40"
                className="me-2 mobileS"
                loading="lazy"
              />
            </div>
            <a
              href="https://wa.me/+5493544302463"
              className="text-info text-decoration-none"
              target="_blank"
              rel="noopener noreferrer"
              title="Contactar por WhatsApp"
            >
              Contáctenos!
            </a>
          </div>
          {/* Columna 2: Contacto */}
          <div className="col-md-4">
            <h5 className="fw-bold">Contacto</h5>
            <ul className="list-unstyled text-light small">
              <li className="mb-2">
                <i className="bi bi-geo-alt-fill me-2" aria-hidden="true"></i>
                Yacanto Traslasierra. Córdoba, Argentina
              </li>
              <li className="mb-2">
                <i className="bi bi-envelope-fill me-2" aria-hidden="true"></i>
                info@hotelyacanto.com
              </li>
              <li>
                <i className="bi bi-phone-fill me-2" aria-hidden="true"></i>
                +54 9 3544 482-002
              </li>
            </ul>
          </div>
          {/* Columna 3: Redes Sociales */}
          <div className="col-md-3">
            <h5 className="fw-bold">Seguinos</h5>
            <div className="mt-3">
              <a
                href="https://www.facebook.com/hotelyacanto"
                className="text-light me-3 redesSo"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Hotel Yacanto"
                title="Facebook Hotel Yacanto"
              >
                <i className="bi bi-facebook"></i>
              </a>
              <a
                href="https://www.instagram.com/hotelyacanto/"
                className="text-light redesSo"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Hotel Yacanto"
                title="Instagram Hotel Yacanto"
              >
                <i className="bi bi-instagram"></i>
              </a>
            </div>
          </div>
        </div>
        {/* Línea divisoria */}
        <hr className="border-light my-4" />
        {/* Copyright y powered by */}
        <div className="text-center small text-light d-flex flex-column align-items-center">
          <div className="mb-1">
            <span className="copyright-circle">C</span>
            Hotel Yacanto S.R.L - Todos los derechos reservados.
          </div>
          <div className="powered-by">
            powered by AnonimosTech
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
