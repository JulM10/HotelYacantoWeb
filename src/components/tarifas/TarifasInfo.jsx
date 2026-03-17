import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import Buscador from '../../components/shared/buscador/buscador';
// estilos
import './TarifasInfo.css';
// imagenes
import imgTarifasInfo from '../../assets/image/home/servicios/bg-cards/imgHabitacion.webp'
import imgTarifasInfo2 from '../../assets/image/home/servicios/bg-cards/ImgInterior.webp'

function TarifasInfo() {
    return (
        <section
            className="container-fluid bg-light"
            aria-label="Información sobre tarifas del Hotel Yacanto"
        >
            <Buscador />
            <Container className="py-5">
                <Row className="align-items-center">
                    <Col md={12} lg={9}>
                        <h1 className="fw-bold mb-3 text-uppercase border-bottom">
                            Información sobre nuestras tarifas en Hotel Yacanto
                        </h1>
                        <p className="lead">
                            Estimado/a huésped, le informamos que nuestras tarifas se actualizan el primer día de cada mes.
                            El monto a abonar corresponderá al valor vigente al momento de efectuar el pago.
                        </p>
                        <p className="lead">
                            Las tarifas se aplican por noche y por habitación, e incluyen IVA, acceso al campo de golf y desayuno.
                            A este valor se suma siempre el servicio de Media Pensión, que no es opcional y constituye la base mínima de nuestro régimen de estadía.
                            El importe final resulta de la tarifa de la habitación más una media pensión por cada persona alojada.
                            Los menores de 12 años abonan únicamente el 50% de la media pensión.
                            Para confirmar su reserva se requiere una seña mínima del 50%, siendo este pago el único que garantiza la tarifa final.
                            En caso de abonar una seña menor, se aplicará el ajuste correspondiente si hubiera cambios de precios.
                        </p>
                        <p className="lead">
                            A continuación encontrará el detalle de precios de nuestras habitaciones y departamentos,
                            los cuales varían según la cantidad de personas, la temporada (baja o alta) y fechas especiales.
                            Ante cualquier consulta, nuestro equipo estará encantado de asistirlo.
                        </p>
                    </Col>
                    <Col md={12} lg={3}>
                        <figure>
                            <img
                                src={imgTarifasInfo}
                                alt="Habitación doble con vista al parque en Hotel Yacanto"
                                title="Habitación doble en Hotel Yacanto"
                                className="img-fluid rounded shadow mb-2"
                                loading="lazy"
                            />
                            <figcaption className="visually-hidden">
                                Habitación doble con vista al parque en Hotel Yacanto
                            </figcaption>
                        </figure>
                        <figure>
                            <img
                                src={imgTarifasInfo2}
                                alt="Interior de habitación familiar en Hotel Yacanto"
                                title="Habitación familiar en Hotel Yacanto"
                                className="img-fluid rounded shadow"
                                loading="lazy"
                            />
                            <figcaption className="visually-hidden">
                                Interior de habitación familiar en Hotel Yacanto
                            </figcaption>
                        </figure>
                    </Col>
                </Row>
                <div className="text-center mt-4">
                    <Link
                        to="/contacto"
                        className="boton-yacanto"
                        title="Contactar al Hotel Yacanto"
                        aria-label="Contactar al Hotel Yacanto"
                    >
                        Contactanos
                    </Link>
                </div>
            </Container>
        </section>
    );
}

export default TarifasInfo;