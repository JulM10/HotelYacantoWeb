import { useState } from "react";
import Swal from "sweetalert2";
import Portada from "../../components/shared/Portada/Portada";
import "./Contacto.css";

import bgServicios from "../../assets/image/home/servicios/bg-servicios.webp";
import imgPortada from "../../assets/image/home/servicios/bg-cards/imgExterior.webp";

function Contacto() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (isSubmitting) return;

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const tel = document.getElementById("tel").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    if (!nombre || !email || !mensaje) {
      Swal.fire({
        icon: "warning",
        title: "Campos incompletos",
        text: "Nombre, email y mensaje son obligatorios.",
        confirmButtonText: "Entendido",
      });
      return;
    }

    setIsSubmitting(true);

    // timeout de 20s por si el server no responde
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);

    try {
      const res = await fetch(
        "https://pruebas.hotelyacanto.com/phpForms/process_form.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ nombre, email, tel, mensaje }),
          signal: controller.signal,
        }
      );
      clearTimeout(timer);

      // Si el server responde 502 con HTML, este catch evita crashear
      const data = await res.json().catch(() => ({}));

      if (res.ok && data?.ok) {
        e.target.reset();
        await Swal.fire({
          icon: "success",
          title: "¡Mensaje enviado!",
          text: "Gracias por escribirnos. Te responderemos a la brevedad.",
          confirmButtonText: "Cerrar",
        });
      } else {
        const detalle =
          data?.status?.mail?.error ||
          data?.status?.sheets?.error ||
          "Ocurrió un problema al enviar el formulario.";
        throw new Error(detalle);
      }
    } catch (err) {
      const msg =
        err?.name === "AbortError"
          ? "Se agotó el tiempo de espera. Intentá nuevamente."
          : err?.message || "No pudimos enviar tu mensaje.";
      Swal.fire({
        icon: "error",
        title: "No se pudo enviar",
        text: msg,
        confirmButtonText: "Reintentar",
      });
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <Portada
        bgImagen={imgPortada}
        titulo="Contactanos"
        bajada="Somos tu mejor eleccion"
        textoBoton="Conocenos mejor"
        linkBoton="/quienes-somos"
      />

      <section className="contacto-section container-fluid bg-contacto py-5">
        <div className="container">
          <div className="row">
            {/* Info */}
            <div className="col-md-8 mb-4 p-4 bg-light rounded shadow-sm">
              <h2 className="fw-bold mb-3 text-uppercase border-bottom">
                Informacion de contacto
              </h2>
              <p className="text-muted">
                Escribinos para proyectos, consultas o presupuestos. Te
                responderemos a la brevedad.
              </p>

              <ul className="list-unstyled mt-4">
                <li className="d-flex align-items-start mb-3">
                  <i className="bi bi-telephone-fill fs-4 text-success me-3"></i>
                  <div>
                    <strong>Telefono</strong>
                    <br />
                    +54 9 3544 482-002
                  </div>
                </li>
                <li className="d-flex align-items-start mb-3">
                  <i className="bi bi-envelope-fill fs-4 text-success me-3"></i>
                  <div>
                    <strong>Email</strong>
                    <br />
                    info@hotelyacanto.com
                  </div>
                </li>
                <li className="d-flex align-items-start mb-3">
                  <i className="bi bi-geo-alt-fill fs-4 text-success me-3"></i>
                  <div>
                    <strong>Direccion</strong>
                    <br />
                    Hotel Yacanto · Calle Pública S/N, Córdoba, Argentina
                  </div>
                </li>
              </ul>

              <a
                href="https://wa.me/53544302463"
                target="_blank"
                rel="noreferrer"
                className="boton-yacanto mt-3"
              >
                <i className="bi bi-whatsapp me-2"></i> Escribinos al WhatsApp
              </a>
            </div>

            {/* Mapa */}
            <div className="col-md-4 pb-4 ">
              <div className="bg-light h-100 p-4 rounded shadow">
                <h4 className="fw-bold mb-3  text-uppercase border-bottom text-center">
                  Encontranos en:
                </h4>

                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d2866.7999442971677!2d-65.029224!3d-32.041345!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9432a330dcba86ef%3A0xa6de3722c60259b7!2sHotel%20Yacanto!5e1!3m2!1ses-419!2sar!4v1754957635301!5m2!1ses-419!2sar"
                  width="100%"
                  height="88%"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Mapa Hotel Yacanto"
                  className="rounded shadow"
                />
              </div>
            </div>

            {/* Form */}
            <div className="col-md-8 bg-light rounded mb-4 shadow py-4 d-flex justify-content-center ">
              <div className="container contenedor-formulario">
                <h4 className="fw-bold mb-3 text-uppercase border-bottom text-center">
                  Dejanos tu consulta:
                </h4>

                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-floating mb-2">
                    <input
                      type="text"
                      className="form-control"
                      id="nombre"
                      placeholder="Nombre"
                      required
                      disabled={isSubmitting}
                    />
                    <label htmlFor="nombre">Nombre</label>
                  </div>

                  <div className="form-floating mb-2">
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      placeholder="Correo electrónico"
                      required
                      disabled={isSubmitting}
                    />
                    <label htmlFor="email">Correo electrónico</label>
                  </div>

                  <div className="form-floating mb-2">
                    <input
                      type="tel"
                      className="form-control"
                      id="tel"
                      placeholder="Telefono"
                      required
                      disabled={isSubmitting}
                    />
                    <label htmlFor="tel">Telefono</label>
                  </div>

                  <div className="form-floating mb-2">
                    <textarea
                      className="form-control"
                      id="mensaje"
                      placeholder="Mensaje"
                      style={{ height: "170px" }}
                      required
                      disabled={isSubmitting}
                    />
                    <label htmlFor="mensaje">Mensaje</label>
                  </div>

                  <div className="d-flex justify-content-center mt-4">
                    <button
                      type="submit"
                      className="boton-yacanto d-inline-flex align-items-center gap-2"
                      disabled={isSubmitting}
                      aria-busy={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          Enviando<span className="dots" aria-hidden="true" />
                        </>
                      ) : (
                        "Enviar mensaje"
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Redes */}
            <div className="col-md-4 ">
              <div className="p-4 rounded shadow bg-light">
                <h5 className="fw-bold mb-3 text-uppercase border-bottom text-center">
                  Seguinos
                </h5>
                <div className="mt-3 d-flex justify-content-center">
                  <a
                    href="https://www.facebook.com/hotelyacanto"
                    className="text-success me-3 redesSo"
                  >
                    <i className="bi bi-facebook"></i>
                  </a>
                  <a
                    href="https://www.instagram.com/hotelyacanto/"
                    className="text-success redesSo"
                  >
                    <i className="bi bi-instagram"></i>
                  </a>
                </div>
                <div className="d-flex justify-content-center py-5">
                  <img
                    src={bgServicios}
                    alt="iamgen hotel"
                    loading="lazy"
                    className="img-fluid rounded"
                  />
                </div>
                <div className="d-flex justify-content-center mt-3">
                  <img
                    src="/img/identidad/Logo-con-nombre-verde.png"
                    alt="iamgen hotel"
                    loading="lazy"
                    className="img-fluid rounded mb-3"
                  />
                </div>
              </div>
            </div>
            {/* fin col */}
          </div>
        </div>
      </section>
    </>
  );
}

export default Contacto;
