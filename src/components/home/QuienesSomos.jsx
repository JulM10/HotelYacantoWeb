// src/components/QuienesSomos.jsx
import { Container, Row, Col, Button } from "react-bootstrap";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./QuienesSomos.css";



export default function QuienesSomos() {
  const [projects, setProjects] = useState(0);
  const [clients, setClients] = useState(0);
  const [years, setYears] = useState(0);

  useEffect(() => {
    const animateCounter = (setState, target, decimals = 0) => {
      let count = 0;
      const increment = target / 40;
      const interval = setInterval(() => {
        count += increment;
        if (count >= target) {
          count = target;
          clearInterval(interval);
        }
        setState(Number(count.toFixed(decimals)));
      }, 30);
    };

    animateCounter(setProjects, 34);
    animateCounter(setClients, 3.8, 1);
    animateCounter(setYears, 100);
  }, []);

  return (
    <section className="quienes-somos py-5 bg-light" id="quienes-somos">
      <Container>
        <Row className="align-items-center">
          <Col md={6} className="mb-4 mb-md-0">
            <h2 className="text-uppercase border-bottom mb-4">Quiénes Somos</h2>
            <p>
              En <strong>Hotel Yacanto</strong> es un tipico hotel ingles de principios de siglo, contruido por las empresas de los ferrocarriles en 1917. Desde ese entonces nunca cerro sus puertas y es propiedad de la familia Madero desde 1966.
            </p>
            <p>
              Si quieres conocer mas de nosotros haz click en el botón de abajo.
            </p>
            <div className="d-flex gap-3 flex-wrap">
              <Link to="/contacto" className="boton-yacanto" title="Ir a la página de contacto del Hotel Yacanto">
                Ir a contacto
              </Link>
              <a className="boton-yacanto"
                 href="https://www.lanacion.com.ar/revista-lugares/el-unico-hotel-centenario-de-la-argentina-que-nunca-cerro-sus-puertas-y-recibe-a-las-familias-de-nid24052025/"
                 title="Leer nota sobre Hotel Yacanto en La Nación"
                 target="_blank"
                 rel="noopener noreferrer"
              >
                Nota en La Nación
              </a>
              <a className="boton-yacanto"
                 href="https://www.youtube.com/watch?v=1qnAGa4bC8s"
                 title="Ver video sobre la historia del Hotel Yacanto"
                 target="_blank"
                 rel="noopener noreferrer"
              >
                Video de nuestra Historia
              </a>
            </div>
          </Col>
          <Col md={6}>
            <div className="valores mt-4">
              <Row>
                <Col xs={6} md={6} lg={4} className="text-center mb-4">
                  <div className="bg-white rounded p-3 shadow h-100">
                    <i className="bi bi-lightbulb-fill text-primary fs-1 mb-2"></i>
                    <h6>Golf, Hotel, Restaurante y eventos</h6>
                  </div>
                </Col>
                <Col xs={6} md={6} lg={4} className="text-center mb-4">
                  <div className="bg-white rounded p-3 shadow h-100">
                    <i className="bi bi-people-fill text-success fs-1 mb-2"></i>
                    <h6>Fundado en 1917</h6>
                  </div>
                </Col>
                <Col xs={6} md={6} lg={4} className="text-center mb-4">
                  <div className="bg-white rounded p-3 shadow h-100">
                    <i className="bi bi-star-fill text-warning fs-1 mb-2"></i>
                    <h6>Con un estilo Inglés Único</h6>
                  </div>
                </Col>
                <Col xs={6} md={6} lg={4} className="mb-4 text-center">
                  <div className="bg-white rounded p-3 pt-4 text-center shadow h-100">
                    <h4 className="text-primary mt-2"><i className="bi bi-houses-fill"></i> {projects}</h4>
                    <p className="mb-0">Habitaciones</p>
                  </div>
                </Col>
                <Col xs={6} md={6} lg={4} className="mb-4">
                  <div className="bg-white rounded p-3 pt-4 text-center shadow h-100">
                    <h4 className="text-success mt-2">{clients}/4 <i className="bi bi-star-half"></i></h4>
                    <p className="mb-0">Valoracion en TripAdvisor</p>
                  </div>
                </Col>
                <Col xs={6} md={6} lg={4} className="mb-4">
                  <div className="bg-white rounded p-3 pt-4 text-center shadow h-100">
                    <h4 className="text-warning mt-2">{years}+</h4>
                    <p className="mb-0">Años de Experiencia</p>
                  </div>
                </Col>
              </Row>
            </div>
            <Row className="text-center my-4"></Row>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
