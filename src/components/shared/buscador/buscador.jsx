import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./buscador.css";

export default function Buscador() {
  const [fechaIngreso, setFechaIngreso] = useState("");
  const [fechaEgreso, setFechaEgreso] = useState("");
  const [adultos, setAdultos] = useState(2);
  const [menores, setMenores] = useState(0);
  const [edadMenor, setEdadMenor] = useState("");

  const numeroWhatsApp = "5493544302463";

  const handleWhatsApp = (e) => {
    e.preventDefault();
    const mensaje = `Hola! Quiero consultar disponibilidad:\nIngreso: ${fechaIngreso}\nEgreso: ${fechaEgreso}\nAdultos: ${adultos}\nMenores: ${menores}${
      menores > 0 ? ` (Edad: ${edadMenor} años)` : ""
    }`;
    const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(
      mensaje
    )}`;
    window.open(url, "_blank");
  };

  return (
    <section className="container-fluid bg-light sticky-top py-2">
      <div className="buscador-container container-fluid bg-light">
        {/* Botón visible solo en mobile */}
        <button
          className="btn btn-outline-primary d-md-none w-100 mb-2"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#buscadorForm"
          aria-expanded="false"
          aria-controls="buscadorForm"
        >
          Buscar disponibilidad
        </button>

        {/* Formulario colapsable */}
        <div className="collapse d-md-block" id="buscadorForm">
          <form onSubmit={handleWhatsApp}>
            <div className="row g-2 align-items-end justify-content-center text-center">
              {/* Fecha ingreso */}
              <div className="col-12 col-sm-6 col-md-2">
                <label
                  htmlFor="fechaIngreso"
                  className="form-label w-100 text-dark"
                >
                  Ingreso
                </label>
                <input
                  type="date"
                  id="fechaIngreso"
                  className="form-control text-center"
                  value={fechaIngreso}
                  onChange={(e) => setFechaIngreso(e.target.value)}
                  required
                />
              </div>

              {/* Fecha egreso */}
              <div className="col-12 col-sm-6 col-md-2">
                <label
                  htmlFor="fechaEgreso"
                  className="form-label w-100 text-dark"
                >
                  Egreso
                </label>
                <input
                  type="date"
                  id="fechaEgreso"
                  className="form-control text-center"
                  value={fechaEgreso}
                  onChange={(e) => setFechaEgreso(e.target.value)}
                  required
                />
              </div>

              {/* Adultos */}
              <div className="col-6 col-md-2">
                <label className="form-label w-100 text-dark">Adultos</label>
                <div className="d-flex justify-content-center align-items-center gap-2">
                  <button
                    type="button"
                    className="btn btn-outline-secondary px-2 py-1"
                    onClick={() => setAdultos(Math.max(1, adultos - 1))}
                  >
                    -
                  </button>
                  <span>{adultos}</span>
                  <button
                    type="button"
                    className="btn btn-outline-secondary px-2 py-1"
                    onClick={() => setAdultos(adultos + 1)}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Menores */}
              <div className="col-6 col-md-2">
                <label className="form-label w-100 text-dark">Menores</label>
                <div className="d-flex justify-content-center align-items-center gap-2">
                  <button
                    type="button"
                    className="btn btn-outline-secondary px-2 py-1"
                    onClick={() => setMenores(Math.max(0, menores - 1))}
                  >
                    -
                  </button>
                  <span>{menores}</span>
                  <button
                    type="button"
                    className="btn btn-outline-secondary px-2 py-1"
                    onClick={() => setMenores(menores + 1)}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Edad menor */}
              <div className="col-12 col-md-2">
                <label
                  htmlFor="edadMenor"
                  className="form-label w-100 text-dark"
                >
                  Edad menor
                </label>
                <select
                  id="edadMenor"
                  className="form-select text-center"
                  value={edadMenor}
                  onChange={(e) => setEdadMenor(e.target.value)}
                  disabled={menores === 0}
                >
                  <option value="">Edad</option>
                  {[...Array(11).keys()].map((i) => (
                    <option key={i} value={i}>
                      {i} años
                    </option>
                  ))}
                </select>
              </div>

              {/* Botón WhatsApp */}
              <div className="col-12 col-md-2 d-grid max-content align-content-center justify-content-center">
                <button type="submit" className="boton-yacanto">
                  Consultar <i className="bi bi-whatsapp"> </i>
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
