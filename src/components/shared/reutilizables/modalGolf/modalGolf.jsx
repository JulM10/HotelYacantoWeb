import "./modalGolf.css";
import { useState } from "react";

function Hoyo({ video, titulo, yardas, par, imgMapa }) {
  const carouselId = `carousel-${titulo.replace(/\s/g, "")}`;

  //useState para el modal de la imagen
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("img");

  const openModal = (type) => {
    setModalType(type);
    setShowModal(true);
  };
  const closeModal = () => setShowModal(false);

  return (
    <>
      <article className="card shadow mb-4" id="card-golf" aria-label={`Información del ${titulo}`}>
        <div id={carouselId} className="carousel slide carousel-fade"
         aria-label={`Galería de video e imagen del ${titulo}`}
        >
          <div className="carousel-inner">
            <div className="carousel-item active">
              <video
                src={video}
                controls
                className="d-block w-100 img-fluid rounded card-media-fixed"
                muted
                onClick={() => openModal("video")}
                style={{ cursor: "pointer" }}
                title={`Video del ${titulo} - ${yardas} yardas, par ${par}`}
                aria-label={`Video del ${titulo} - ${yardas} yardas, par ${par}`}
              />
            </div>
            <div className="carousel-item">
              <img
                src={imgMapa}
                alt={`Mapa del ${titulo} en el campo de golf`}
                title={`Mapa del ${titulo} en el campo de golf`}
                className="d-block w-100 img-fluid rounded card-media-fixed"
                onClick={() => openModal("img")}
                style={{ cursor: "pointer" }}
              />
            </div>
          </div>
          <button
            className="carousel-control-prev altura-custom pt-5"
            type="button"
            data-bs-target={`#${carouselId}`}
            data-bs-slide="prev"
            aria-label="Ver anterior"
          >
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Anterior</span>
          </button>
          <button
            className="carousel-control-next altura-custom pt-5"
            type="button"
            data-bs-target={`#${carouselId}`}
            data-bs-slide="next"
            aria-label="Ver siguiente"
          >
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Siguiente</span>
          </button>
        </div>
        <div className="card-body">
          <h5 className="text-uppercase fw-semibold titulo-card-golf">{titulo}</h5>
          <p>
            <i className="bi bi-person-walking custom-icons" aria-hidden="true"></i>
            <strong> Yardas:</strong> {yardas}
          </p>
          <p>
            <i className="bi bi-flag custom-icons" aria-hidden="true"></i>
            <strong> Par:</strong> {par}
          </p>
        </div>
      </article>

      {/* Modal */}
      {showModal && (
        <div
          className="modal fade show"
          style={{ display: "block", background: "rgba(0,0,0,0.8)" }}
          tabIndex="-1"
          onClick={closeModal}
          aria-modal="true"
          role="dialog"
        >
          <div
            className="modal-dialog modal-dialog-centered"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content bg-transparent border-0">
              <div className="modal-body d-flex justify-content-center align-items-center">
                {modalType === "img" ? (
                  <img
                    src={imgMapa}
                    alt={`Mapa ampliado del ${titulo} en el campo de golf`}
                    title={`Mapa ampliado del ${titulo} en el campo de golf`}
                    className="img-fluid rounded"
                    style={{ maxHeight: "80vh" }}
                  />
                ) : (
                  <video
                    src={video}
                    controls
                    autoPlay
                    className="img-fluid rounded"
                    style={{ maxHeight: "80vh" }}
                    title={`Video ampliado del ${titulo} - ${yardas} yardas, par ${par}`}
                  />
                )}
              </div>
              <button
                type="button"
                className="btn-close btn-close-white position-absolute top-0 end-0 m-3"
                aria-label="Cerrar"
                onClick={closeModal}
              ></button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Hoyo;