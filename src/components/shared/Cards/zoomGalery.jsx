import { useEffect, useRef } from "react";
import Swiper from "swiper";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./habitaciones.css";

export default function ZoomGallery({ imagenes, indexInicial = 0, onClose }) {
  const zoomRef = useRef(null);
  const swiperInstance = useRef(null);

  useEffect(() => {
    if (zoomRef.current && !swiperInstance.current) {
      swiperInstance.current = new Swiper(zoomRef.current, {
        initialSlide: indexInicial,
        loop: true,
        modules: [Navigation, Pagination],
        navigation: {
          nextEl: ".zoom-button-next",
          prevEl: ".zoom-button-prev",
        },
        pagination: {
          el: ".zoom-pagination",
          clickable: true,
        },
      });
    }
  }, [indexInicial]);

  return (
    <div
      className="zoom-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Galería de imágenes ampliadas de la habitación"
    >
      <div className="zoom-container" onClick={(e) => e.stopPropagation()}>
        <div
          className="swiper-container"
          ref={zoomRef}
          aria-label="Carrusel de imágenes ampliadas"
        >
          <div className="swiper-wrapper">
            {imagenes.map((img, i) => (
              <div className="swiper-slide" key={i}>
                <img
                  src={img}
                  alt={`Imagen ampliada ${i + 1} de la habitación en Hotel Yacanto`}
                  title={`Imagen ampliada ${i + 1} de la habitación en Hotel Yacanto`}
                  className="zoom-img"
                  loading="lazy"
                />
              </div>
            ))}
          </div>

          {/* Botones personalizados con íconos boutique */}
          <button
            className="zoom-button-next"
            aria-label="Ver siguiente imagen"
            title="Ver siguiente imagen"
            tabIndex={0}
          >
            <i className="bi bi-chevron-right" aria-hidden="true"></i>
          </button>
          <button
            className="zoom-button-prev"
            aria-label="Ver imagen anterior"
            title="Ver imagen anterior"
            tabIndex={0}
          >
            <i className="bi bi-chevron-left" aria-hidden="true"></i>
          </button>

          {/* Paginación visual */}
          <div className="zoom-pagination" aria-label="Paginación de imágenes"></div>
        </div>

        {/* Botón de cierre */}
        <button
          className="btn btn-light btn-close-zoom"
          onClick={onClose}
          aria-label="Cerrar galería"
          title="Cerrar galería"
        >
          ×
        </button>
      </div>
    </div>
  );
}
