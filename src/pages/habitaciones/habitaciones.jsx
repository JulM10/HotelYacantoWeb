import { useState } from "react";
import HabitacionCard from "../../components/shared/Cards/PropertyCard";
import habitaciones from "../../hooks/habitaciones";
import Portada from "../../components/shared/Portada/Portada";
import ImgHab from "../../assets/image/habitaciones/24/FPR_0175.webp";
import Filtro from '../../components/shared/filtro/filtro';

const CARDS_POR_PAGINA = 6;

function Habitaciones() {
  //constante paginacion
  const [paginaActual, setPaginaActual] = useState(1);
  //Constante filtros
  const [filtros, setFiltros] = useState({});

  const handleVerMas = (id) => {
    console.log("Ver más:", id);
  };

  const handleMeInteresa = (titulo) => {
    console.log("Me interesa:", titulo);
  };

  // 🔹 Esta función recibe los filtros del componente Filtro
  const handleBuscar = (criterios) => {
    console.log("Filtros seleccionados:", criterios);
    setFiltros(criterios);
    setPaginaActual(1); // Reiniciar a la página 1
  };

  // 🔹 Aplico los filtros a las habitaciones
  const habitacionesFiltradas = habitaciones.filter((h) => {
    const cumpleTipo = filtros.tipo ? h.tipo === filtros.tipo : true;
    const cumpleUbicacion = filtros.ubicacion ? h.piso === filtros.ubicacion : true;
    const cumplePasillo = filtros.pasillo ? h.pasillo === filtros.pasillo : true;
    const cumplePersonas = filtros.personas ? h.maxpersonas == filtros.personas : true;
    return cumpleTipo && cumpleUbicacion && cumplePasillo && cumplePersonas;
  });

  const totalPaginas = Math.ceil(habitacionesFiltradas.length / CARDS_POR_PAGINA);

  const habitacionesPaginadas = habitacionesFiltradas.slice(
    (paginaActual - 1) * CARDS_POR_PAGINA,
    paginaActual * CARDS_POR_PAGINA
  );

  return (
    <>
      <Portada
        titulo="Habitaciones en Hotel Yacanto"
        bajada="Descubre nuestras cómodas y acogedoras habitaciones en las sierras de Córdoba. Todas incluyen baño privado, Wi-Fi y desayuno."
        bgImagen={ImgHab}
        textoBoton="Ir a Reservas"
        linkBoton="https://www.alojasotfware.com/reservasonline.php?quehotel=2041"
        altImagen="Habitaciones del Hotel Yacanto en Córdoba"
        titleImagen="Habitaciones Hotel Yacanto"
      />
      <Filtro onBuscar={handleBuscar} />
      <section
        className="container-fluid bg-light"
        aria-label="Listado de habitaciones del Hotel Yacanto"
      >
        <div className="container py-4">
          <h1 className="fw-bold text-uppercase text-center mb-4 border-bottom">
            Habitaciones en Hotel Yacanto
          </h1>
          <p className="text-center mb-4">
            Elija entre nuestras habitaciones familiares, dobles y singles, todas
            equipadas con baño privado, Wi-Fi, calefacción, Aire acondicionado y desayuno incluido.
            Reserve su estadía en el corazón de las sierras de Córdoba.
          </p>
          <div className="row">
            {habitacionesPaginadas.map((h) => (
              <HabitacionCard
                key={h.id}
                habitacion={h}
                onVerMas={handleVerMas}
                onMeInteresa={handleMeInteresa}
              />
            ))}
          </div>

          {/* Paginador */}
          <nav
            className="d-flex justify-content-center mt-4"
            aria-label="Paginador de habitaciones"
          >
            {[...Array(totalPaginas)].map((_, i) => (
              <button
                key={i}
                className={`btn btn-sm mx-1 ${paginaActual === i + 1 ? "btn-success" : "btn-outline-success"
                  }`}
                onClick={() => {
                  setPaginaActual(i + 1);
                  const mitad = window.innerHeight / 1;
                  window.scrollTo({ top: mitad, behavior: "smooth" });
                }}
                aria-label={`Ir a la página ${i + 1} de habitaciones`}
                title={`Página ${i + 1}`}
              >
                {i + 1}
              </button>
            ))}
          </nav>
        </div>
      </section>
    </>
  );
}

export default Habitaciones;
