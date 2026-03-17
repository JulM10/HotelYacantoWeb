import { Container } from "react-bootstrap";
import "./BannerReservas.css";

const BannerReserva = () => {
  return (
    <section
      className="banner-reserva position-relative text-white d-flex align-items-center"
      aria-label="Reserva tu estadía en Hotel Yacanto"
    >
      <div className="overlay position-absolute w-100 h-100" aria-hidden="true"></div>

      <Container className="position-relative text-center py-5">
        <h2 className="fw-bold display-5">
          ¿Listo para tu próxima escapada en Hotel Yacanto?
        </h2>
        <p className="lead">
          ¡Reservá ahora y asegurá tu lugar en nuestro hotel en las sierras de Córdoba!
        </p>

        <a
          href="https://www.alojasotfware.com/reservasonline.php?quehotel=2041"
          target="_blank"
          rel="noopener noreferrer"
          className="boton-yacanto btn-lg mt-3 d-inline-flex align-items-center gap-2"
          title="Reservar habitación en Hotel Yacanto"
          aria-label="Reservar habitación en Hotel Yacanto"
        >
          <i className="bi bi-calendar-check px-2" aria-hidden="true"></i>
          Reservar ahora
        </a>
      </Container>
    </section>
  );
};

export default BannerReserva;
