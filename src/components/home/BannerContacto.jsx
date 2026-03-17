// src/components/home/BannerContacto.jsx
import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import "./BannerContacto.css";

export default function BannerContacto() {
  return (
    <section className="banner-contacto text-white d-flex align-items-center" id="cta-contacto">
      <div className="overlay"></div>
      <Container className="text-center content">
        <h2 className="display-5 fw-bold mb-3">
          ¿Querés <span className="text-acento">disfrutar de un verdadero descanso</span>?
        </h2>
        <p className="lead mb-4">Contactanos y reservá ahora</p>
        <Link to="/contacto" className="boton-yacanto">
          Ir a contacto
        </Link>
      </Container>
    </section>
  );
}
