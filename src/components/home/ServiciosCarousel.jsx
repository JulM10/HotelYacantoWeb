// src/components/ServiciosCarousel.jsx
import { Swiper, SwiperSlide } from 'swiper/react';
import { Link } from "react-router-dom";
import { Row, Col } from "react-bootstrap";
import { EffectCoverflow, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/navigation';
import './ServiciosCarousel.css';

// imagenes
import bgServicios from '../../assets/image/home/servicios/bg-servicios1.webp'
import imgExterior from '../../assets/image/home/servicios/bg-cards/imgExterior.webp';
import imgRestaurante from '../../assets/image/home/servicios/bg-cards/imgRestaurante.webp';
import imgInterior from '../../assets/image/home/servicios/bg-cards/imgInterior.webp';
import imgComodida from '../../assets/image/home/servicios/bg-cards/imgComodida.webp';
import imgOrgEventos from '../../assets/image/home/servicios/bg-cards/imgEvento.webp';
import imgGolf from '../../assets/image/home/servicios/bg-cards/imgGolf.webp';
import imgHabitaciones from '../../assets/image/home/servicios/bg-cards/imgHabitacion.webp'

const servicios = [
    {
        titulo: 'Actividades en el Exterior',
        icono: 'bi-palette',
        bajada: 'Contamos con actividades en el jardín para adultos y niños.',
        items: [
            'Pileta',
            'Juegos para niños',
            'Golf',
            'Tenis',
            'Pádel',
            'Mini fútbol'
        ],
        color: 'bg-verde',
        imagen: imgExterior,
        alt: 'Actividades en el exterior del hotel: pileta, golf, tenis y juegos para niños'
    },
    {
        titulo: 'Actividades en el Interior',
        icono: 'bi-laptop',
        bajada: 'Múltiples comodidades para disfrutar dentro del hotel.',
        items: [
            'Juegos para niños',
            'Ping-Pong',
            'Televisión',
            'Servicio de bar y comida',
            'Espacio de coworking'
        ],
        color: 'bg-marron',
        imagen: imgInterior,
        alt: 'Actividades en el interior del hotel: juegos, ping-pong, coworking y bar'
    },
    {
        titulo: 'Comodidad para el Pasajero',
        icono: 'bi-megaphone',
        bajada: 'Contamos con múltiples servicios para el hospedaje.',
        items: [
            'Wi-Fi',
            'Baby sitter',
            'Masajes',
            'Pet friendly',
            'Cocheras',
            'Seguridad',
            'Room service',
            'Lavandería'
        ],
        color: 'bg-gris',
        imagen: imgComodida,
        alt: 'Comodidades para el pasajero: Wi-Fi, baby sitter, masajes, pet friendly y más'
    },
    {
        titulo: 'Organización de Eventos',
        icono: 'bi-calendar-event',
        bajada: 'Planificamos y producimos eventos que dejan huella.',
        items: [
            'Casamientos',
            'Cumpleaños',
            'Clínicas',
            'Congresos',
            'Retiros',
        ],
        color: 'bg-verde',
        imagen: imgOrgEventos,
        alt: 'Organización de eventos: casamientos, cumpleaños, congresos y retiros'
    },
    {
        titulo: 'Nuestro Restaurante y Bar',
        icono: 'bi-building',
        bajada: 'Reservá tu mesa.',
        items: [
            'Disponibles para almuerzos, meriendas y cenas',
            'Amplia carta de comidas',
            'Menú del día para adultos y niños',
            'Bar de tragos para disfrutar',
        ],
        color: 'bg-marron',
        imagen: imgRestaurante,
        alt: 'Restaurante y bar del hotel: carta de comidas y menú del día'
    },
    {
        titulo: 'Nuestra Cancha de Golf',
        icono: 'bi-bullseye',
        bajada: 'Conocé nuestra cancha de golf.',
        items: [
            'Cancha tradicional inglesa diseñada por Carlos Blasi con fairways angostos',
            '9 hoyos',
            'Torneo anual aniversario',
            'Torneo de socios',
            'Abierta para todos los jugadores abonando el green fee',
            'Alquiler de bolsa completa para jugar',
        ],
        color: 'bg-rojo',
        imagen: imgGolf,
        alt: 'Cancha de golf tradicional inglesa de 9 hoyos en el hotel'
    },
    {
        titulo: 'Nuestras Habitaciones',
        icono: 'bi-bullseye',
        bajada: 'Habitaciones confortables y equipadas.',
        items: [
            'Familiares: 2 cuartos y un baño',
            'Single/Dobles: 1 habitación y un baño',
            'Aire acondicionado y calefacción',
            'Baño privado',
            'Televisión y Wi-Fi',
            'Media pensión: incluye comida de 3 pasos sin bebida'
        ],
        color: 'bg-gris',
        imagen: imgHabitaciones,
        alt: 'Habitaciones familiares, dobles y singles con baño privado y Wi-Fi'
    }
];

function ServiciosCarousel() {
    return (
        <section
            className='contenedorServicios py-5 h-100'
            style={{ backgroundImage: `url(${bgServicios})` }}
            aria-label="Servicios del Hotel Yacanto"
        >
            <div className="container">
                <h2 className="text-center text-light border-bottom text-uppercase fw-bold">
                    Nuestros servicios
                </h2>
                <p className="text-center text-light mb-4">
                    Descubre todas las comodidades, actividades y servicios que ofrece Hotel Yacanto para una estadía inolvidable en las sierras de Córdoba.
                </p>
            </div>
            <div className="servicios-wrapper position-relative">
                <div className="container py-4 h-100 bg-swippers">
                    <Swiper
                        effect={'coverflow'}
                        grabCursor={true}
                        centeredSlides={true}
                        slidesPerView={'auto'}
                        loop={true}
                        watchSlidesProgress={true}
                        slideToClickedSlide={true}
                        navigation={{
                            nextEl: '.custom-next-abs',
                            prevEl: '.custom-prev-abs'
                        }}
                        coverflowEffect={{
                            rotate: 50,
                            stretch: 0,
                            depth: 200,
                            modifier: 1,
                            slideShadows: false,
                        }}
                        pagination={{
                            el: '.bulletsServicios',
                            clickable: true
                        }}
                        modules={[EffectCoverflow, Navigation, Pagination]}
                        className="mySwiper"
                        aria-label="Carrusel de servicios del hotel"
                    >
                        {servicios.map((servicio, i) => (
                            <SwiperSlide key={i} className="servicio-slide py-2">
                                <article className={`card-servicios text-white`} aria-label={servicio.titulo}>
                                    {/* Imagen para SEO y accesibilidad */}
                                    <img
                                        src={servicio.imagen}
                                        alt={servicio.alt}
                                        title={servicio.titulo}
                                        className="d-none"
                                        aria-hidden="false"
                                    />
                                    <div className="servicio-header" style={{ position: "relative" }}>
                                        <div
                                            className="icono-bg"
                                            style={{ backgroundImage: `url(${servicio.imagen})` }}
                                            role="img"
                                            aria-label={servicio.alt}
                                            title={servicio.titulo}
                                        ></div>
                                    </div>
                                    <div className={`servicio-body p-4 ${servicio.color}`}>
                                        <h3 className="card-title text-uppercase fw-bold h5">{servicio.titulo}</h3>
                                        <p className="small pt-2">{servicio.bajada}</p>
                                        <ul className="ps-3">
                                            {servicio.items.map((item, j) => (
                                                <li key={j} className="small">{item}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </article>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                    <div className="bulletsServicios mt-4 d-flex justify-content-center"></div>
                </div>
                <button className="custom-prev-abs" aria-label="Ver servicio anterior">
                    <i className="bi bi-chevron-left fs-4"></i>
                </button>
                <button className="custom-next-abs" aria-label="Ver siguiente servicio">
                    <i className="bi bi-chevron-right fs-4"></i>
                </button>
            </div>
            <div className="container">
                <Row className="d-flex justify-content-center align-content-center w-100 g-4">
                    <Col lg={4} md={6} xs={12} className='d-flex justify-content-center'>
                        <Link
                            className="boton-yacanto"
                            to="/restaurante-eventos"
                            title="Restaurante y eventos del Hotel Yacanto"
                        >
                            Restaurante y eventos
                        </Link>
                    </Col>
                    <Col lg={4} md={6} xs={12} className='d-flex justify-content-center'>
                        <Link
                            className="boton-yacanto"
                            to="/nuestras-habitaciones"
                            title="Habitaciones del Hotel Yacanto"
                        >
                            Nuestras Habitaciones
                        </Link>
                    </Col>
                    <Col lg={4} md={6} xs={12} className='d-flex justify-content-center'>
                        <Link
                            className="boton-yacanto"
                            to="/golf"
                            title="Cancha de golf del Hotel Yacanto"
                        >
                            Cancha de golf
                        </Link>
                    </Col>
                </Row>
            </div>
        </section>
    );
}

export default ServiciosCarousel;
