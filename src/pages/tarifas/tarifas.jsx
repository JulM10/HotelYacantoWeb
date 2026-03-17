
import Portada from '../../components/shared/Portada/Portada';
import { Helmet } from 'react-helmet';
import TarifasInfo from '../../components/tarifas/TarifasInfo';
import TablaTarifas from '../../components/tarifas/TablaTarifas';
import BannerReserva from '../../components/shared/reutilizables/bannerReserva/BannerReservas';
// estilos 
import './tarifas.css'
// imagenes
import imgPortada from '../../assets/image/home/servicios/bg-cards/imgExterior.webp';

function Tarifas() {
    return (
        <>
            <Helmet>
                <title>Tarifas | Hotel Yacanto</title>
                <meta
                    name="description"
                    content="Descubre las tarifas del Hotel Yacanto y disfruta de tu descanso."
                />
            </Helmet>
            <Portada
                titulo="Nuestras tarifas"
                bajada="Descubre nuestras opciones de alojamiento pensadas para cada necesidad. Consulta precios por temporada y promociones exclusivas."
                bgImagen={imgPortada}
                textoBoton="Reservar ahora"
                linkBoton="https://www.alojasotfware.com/reservasonline.php?quehotel=2041"
            />
            <TarifasInfo />
            <TablaTarifas />
            <BannerReserva />
        </>
    )
}

export default Tarifas;
