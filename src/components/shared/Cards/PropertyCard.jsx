import { useEffect, useRef, useState } from "react";
import Swiper from "swiper";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import ZoomGallery from "./zoomGalery";
import "./habitaciones.css";

export default function HabitacionCard({ habitacion }) {
  const swiperRef = useRef(null);
  const [zoomActivo, setZoomActivo] = useState(false);
  const [zoomIndex, setZoomIndex] = useState(0);

  useEffect(() => {
    if (swiperRef.current) {
      new Swiper(swiperRef.current, {
        loop: true,
        modules: [Navigation, Pagination],
        pagination: { el: `.swiper-pagination`, clickable: true },
        navigation: {
          nextEl: `.swiper-button-next-${habitacion.id}`,
          prevEl: `.swiper-button-prev-${habitacion.id}`,
        },
      });
    }
  }, [habitacion.id]);

  const imagenesFiltradas = habitacion.imagenes;

  return (
    <article
      className="col-12 col-md-6 col-lg-4 d-flex flex-wrap mb-4"
      aria-label={`Habitación ${habitacion.titulo} en Hotel Yacanto`}
    >
      <div className="card shadow-lg border-0 rounded-4 overflow-hidden elegant-card mb-4 h-100">
        <div className="swiper-container" ref={swiperRef}>
          <div className="swiper-wrapper">
            {imagenesFiltradas.map((img, i) => (
              <div className="swiper-slide" key={i}>
                <img
                  src={img}
                  className="img-card-habitaciones img-fluid cursor-zoom"
                  alt={`Foto de la habitación ${habitacion.titulo} en Hotel Yacanto`}
                  title={`Habitación ${habitacion.titulo} - Hotel Yacanto`}
                  loading="lazy"
                  onClick={() => {
                    setZoomIndex(i);
                    setZoomActivo(true);
                  }}
                />
              </div>
            ))}
          </div>
          <button
            className={`swiper-button-prev swiper-button-prev-${habitacion.id}`}
            aria-label="Ver imagen anterior"
            title="Ver imagen anterior"
          ></button>
          <button
            className={`swiper-button-next swiper-button-next-${habitacion.id}`}
            aria-label="Ver imagen siguiente"
            title="Ver imagen siguiente"
          ></button>
          <div className="swiper-pagination" aria-label="Paginación de imágenes"></div>
        </div>
        <div className="card-body bg-light-green text-dark p-4">
          <div className="card-icons d-flex justify-content-between mb-3 text-success">
            <span>
              <i className="fas fa-expand bi bi-people-fill" aria-hidden="true"></i> {habitacion.metrosCuadrados} personas
            </span>
            {habitacion.habitaciones > 0 && (
              <span>
                <i className="fas fa-bed" aria-hidden="true"></i> {habitacion.habitaciones} Hab
              </span>
            )}
            {habitacion.banos > 0 && (
              <span>
                <i className="fas fa-bath" aria-hidden="true"></i> {habitacion.banos} Baño
              </span>
            )}
          </div>

          <h2 className="card-title fw-bold text-success h5">
            {habitacion.titulo}
          </h2>
          <p className="card-text">
            <strong>Categoría:</strong> {habitacion.cantPersonas} {habitacion.tipo}
          </p>
          <p className="card-text">
            <strong>Calefacción:</strong> {habitacion.Calefaccion}
          </p>
          <p className="card-text">
            <i className="fas fa-map-marker-alt" aria-hidden="true"></i> {habitacion.piso} {habitacion.pasillo}
          </p>

          <div className="d-flex justify-content-center mt-3 mb-3">
            <button
              className="btn btn-success rounded-pill px-4 d-flex align-items-center gap-2"
              onClick={() => {
                const mensaje = encodeURIComponent(
                  `Hola 👋 Estoy interesado en la habitación "${habitacion.titulo}". ¿Está disponible?`
                );
                const telefono = "5493544302463";
                window.open(`https://wa.me/${telefono}?text=${mensaje}`, "_blank");
              }}
              aria-label={`Consultar disponibilidad de la habitación ${habitacion.titulo} por WhatsApp`}
              title={`Consultar disponibilidad de la habitación ${habitacion.titulo} por WhatsApp`}
            >
              <i className="fab fa-whatsapp" aria-hidden="true"></i> Me interesa
            </button>
          </div>
        </div>
      </div>

      {zoomActivo && (
        <ZoomGallery
          imagenes={imagenesFiltradas}
          indexInicial={zoomIndex}
          onClose={() => setZoomActivo(false)}
        />
      )}
    </article>
  );
}
