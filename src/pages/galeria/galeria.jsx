import Portada from '../../components/shared/Portada/Portada';
import bgServicios from "../../assets/image/home/servicios/bg-servicios.webp";
import Fotos from '../../components/shared/reutilizables/fotos/fotos.jsx';

//fotos galeria
import Foto1 from '../../assets/image/galeria/HotelTarde.webp'
import Foto2 from '../../assets/image/galeria/HotelTarde2.webp'
import Foto3 from '../../assets/image/galeria/Evento.webp'
import Foto4 from '../../assets/image/galeria/Pasta.webp'
import Foto5 from '../../assets/image/galeria/pileta_1_.webp'
import Foto6 from '../../assets/image/galeria/Postre.webp'
import Foto7 from '../../assets/image/galeria/HotelTarde3.webp'
import Foto8 from '../../assets/image/galeria/Desayuno.webp';
import Foto9 from '../../assets/image/galeria/mesa.webp'
import Foto10 from '../../assets/image/galeria/Evento1.webp'
import Foto11 from '../../assets/image/galeria/HuevoYacanto.webp'
import Foto12 from '../../assets/image/galeria/Cochera.webp'
import Foto13 from '../../assets/image/galeria/Escalera.webp'
import Foto14 from '../../assets/image/galeria/Galeria.webp'
import Foto15 from '../../assets/image/galeria/Noche.webp'
import Foto16 from '../../assets/image/galeria/Noche1.webp'
import Foto17 from '../../assets/image/galeria/Pasillo.webp'
import Foto18 from '../../assets/image/galeria/Patio.webp'
import Foto19 from '../../assets/image/galeria/Pileta.webp'
import Foto20 from '../../assets/image/galeria/Pileta2.webp'

function Galería() {
    return (
        <>
            <Portada
                titulo="Hotel Yacanto"
                bajada="Conoce nuestra galería de imágenes"
                textoBoton="Reserva ahora"
                linkBoton="https://www.alojasotfware.com/reservasonline.php?quehotel=2041"
                bgImagen={bgServicios}
                altImagen="Vista frontal del Hotel Yacanto en Córdoba"
                titleImagen="Hotel Yacanto, alojamiento en Córdoba"
            />
            <Fotos
                img1={Foto1}
                img2={Foto2}
                img3={Foto3}
                img4={Foto4}
                img5={Foto5}
            />
            <Fotos
                img1={Foto6}
                img2={Foto7}
                img3={Foto8}
                img4={Foto9}
                img5={Foto10}
            />
            <Fotos
                img1={Foto11}
                img2={Foto12}
                img3={Foto13}
                img4={Foto14}
                img5={Foto15}
            />
            <Fotos
                img1={Foto16}
                img2={Foto17}
                img3={Foto18}
                img4={Foto19}
                img5={Foto20}
            />
        </>
    );
}
export default Galería;