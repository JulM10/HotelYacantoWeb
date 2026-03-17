import { Link } from "react-router-dom";
import "./restaurante.css";

function PortadaRestaurante({ link }) {
    return (
        <>
            <div className="bg-light container-fluid p-4">
                <h2 className="text-uppercase text-center text-dark border-bottom fw-bold display-6 mb-3">
                    Conoce nuestra carta
                </h2>
                <p className="lead text-dark text-center">Nuestra carta está llena de sabores únicos y tradicionales del Hotel Yacanto.</p>
                <div className="contener-iframe d-flex w-100 justify-content-center md-4">
                    <iframe
                        src={link}
                        title="Carta digital del restaurante - menú actualizado"
                        allowFullScreen
                        className="bg-light m-2"
                    />
                </div>
                <div className="d-flex justify-content-center py-4">
                    <Link className="boton-yacanto" to='/contacto'>Contactanos</Link>
                </div>
            </div>
        </>
    );
}

export default PortadaRestaurante;