import Portada from '../../components/shared/Portada/Portada';
import PortadaRestaurante from '../../components/shared/reutilizables/restaurante/restaurante.jsx';
import Comedor from '../../assets/image/portadas/ComedorHotel.webp'
import Eventos from '../../assets/image/portadas/EventosHotel.webp'
import comida from '../../assets/image/portadas/comida1.webp'
import asado from '../../assets/image/portadas/PatioAsador1.webp'
import Fotos from '../../components/shared/reutilizables/fotos/fotos.jsx';
import Chef from '../../assets/image/galeria/Willy.webp'
import Plato from '../../assets/image/galeria/Plato.webp'

function Restaurante() {
    return (
        <>
            <Portada
                titulo="Visita nuestro restaurante"
                bajada=""
                bgImagen={Comedor}
                textoBoton="Reservá tu mesa"
                linkBoton="https://wa.me/5493544302463?text=Hola!%20Quiero%20reservar%20una%20mesa."
            />
            <PortadaRestaurante
                link={"https://drive.google.com/file/d/1-fS1d8QRlIFH7vK8uWJJaw37d-8gRih8/preview"}
            />
            <Fotos
                img1={Comedor}
                img2={asado}
                img3={comida}
                img4={Plato}
                img5={Chef}
            />
            <Portada
                titulo="Reservá tu evento"
                bajada="Hacé de tu evento algo único e inolvidable"
                bgImagen={Eventos}
                textoBoton="Organizá tu evento con nosotros"
                linkBoton="https://wa.me/5493544302463?text=Hola!%20Quiero%20hacer%20un%20evento%20con%20ustedes."
            />
        </>
    )
}

export default Restaurante;
