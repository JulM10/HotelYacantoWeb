import Portada from '../../components/shared/Portada/Portada';
import QuienesSomos from '../../components/home/QuienesSomos';
import ServiciosCarousel from '../../components/home/ServiciosCarousel';
import BannerReservas from '../../components/shared/reutilizables/bannerReserva/BannerReservas';
import Buscador from '../../components/shared/buscador/buscador';
// multimedia
import vidHotel from '../../assets/image/portadas/vidHotel.mp4'



function Home() {
    return (
        <>
            <Portada
                titulo="Hotel Yacanto"
                bajada="Todavía queda un lugar así..."
                textoBoton="Reserva ahora"
                linkBoton="https://www.alojasotfware.com/reservasonline.php?quehotel=2041"
                bgVideo={vidHotel}
                altImagen="Vista aérea del Hotel Yacanto en las sierras de Córdoba"
                titleImagen="Hotel Yacanto, alojamiento en Córdoba"
            />
                <Buscador />
            <QuienesSomos />
            <ServiciosCarousel />
            <BannerReservas />
        </>
    )
}

export default Home;