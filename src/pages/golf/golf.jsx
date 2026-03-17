import Portada from '../../components/shared/Portada/Portada';
import Hoyo from '../../components/shared/reutilizables/modalGolf/modalGolf.jsx';
import './golf.css';

// multimedia
//Videos Cancha
import Hoyo1 from '../../assets/image/golf/Videos/Hoyo1.mp4';
import Hoyo2 from '../../assets/image/golf/Videos/Hoyo2.mp4';
import Hoyo3 from '../../assets/image/golf/Videos/Hoyo3.mp4';
import Hoyo4 from '../../assets/image/golf/Videos/Hoyo4.mp4';
import Hoyo5 from '../../assets/image/golf/Videos/Hoyo5.mp4';
import Hoyo6 from '../../assets/image/golf/Videos/Hoyo6.mp4';
import Hoyo7 from '../../assets/image/golf/Videos/Hoyo7.mp4';
import Hoyo8 from '../../assets/image/golf/Videos/Hoyo8.mp4';
import Hoyo9 from '../../assets/image/golf/Videos/Hoyo9.mp4';
//Imagenes cancha
import CanchaImg from '../../assets/image/golf/imagenes/GolfHotel.webp';
import Hoyo1Mapa from '../../assets/image/golf/imagenes/HoyoGolf1.png';
import Hoyo2Mapa from '../../assets/image/golf/imagenes/HoyoGolf2.png';
import Hoyo3Mapa from '../../assets/image/golf/imagenes/HoyoGolf3.png';
import Hoyo4Mapa from '../../assets/image/golf/imagenes/HoyoGolf4.png';
import Hoyo5Mapa from '../../assets/image/golf/imagenes/HoyoGolf5.png';
import Hoyo6Mapa from '../../assets/image/golf/imagenes/HoyoGolf6.png';
import Hoyo7Mapa from '../../assets/image/golf/imagenes/HoyoGolf7.png';
import Hoyo8Mapa from '../../assets/image/golf/imagenes/HoyoGolf8.png';
import Hoyo9Mapa from '../../assets/image/golf/imagenes/HoyoGolf9.png';
import CanchaCompletaImg from '../../assets/image/golf/imagenes/PlanoCanchaCompleta.png';
import LogoGolf from '../../assets/image/golf/imagenes/LogoGolf.png';

function Golf() {
  const hoyos = [
    { video: Hoyo1, titulo: "Hoyo 1", yardas: 271, par: 4, imgMapa: Hoyo1Mapa },
    { video: Hoyo2, titulo: "Hoyo 2", yardas: 207, par: 3, imgMapa: Hoyo2Mapa },
    { video: Hoyo3, titulo: "Hoyo 3", yardas: 363, par: 4, imgMapa: Hoyo3Mapa },
    { video: Hoyo4, titulo: "Hoyo 4", yardas: 385, par: 5, imgMapa: Hoyo4Mapa },
    { video: Hoyo5, titulo: "Hoyo 5", yardas: 155, par: 3, imgMapa: Hoyo5Mapa },
    { video: Hoyo6, titulo: "Hoyo 6", yardas: 446, par: 5, imgMapa: Hoyo6Mapa },
    { video: Hoyo7, titulo: "Hoyo 7", yardas: 312, par: 4, imgMapa: Hoyo7Mapa },
    { video: Hoyo8, titulo: "Hoyo 8", yardas: 382, par: 4, imgMapa: Hoyo8Mapa },
    { video: Hoyo9, titulo: "Hoyo 9", yardas: 277, par: 4, imgMapa: Hoyo9Mapa },
  ];

  return (
    <>
      <Portada
        titulo={"Golf Club Yacanto"}
        bajada={"Disfruta de nuestro campo de 9 hoyos, al pie de las sierras"}
        bgImagen={CanchaImg}
        textoBoton={"Página de Golf"}
        linkBoton={"https://www.vistagolf.com.ar/paginas/homs/yacanto/Home.asp"}
      />

      <section className="container-fluid bg-custom-golf py-4">
        <div className="container my-4">
          <div className="row flex-lg-row flex-column-reverse">
            {/* Columna izquierda: Hoyos */}
            <div className="col-12 col-lg-8">
              <div className="row">
                {hoyos.map((hoyo, idx) => (
                  <div className="col-12 col-md-4 mb-4" key={idx}>
                    <Hoyo {...hoyo} />
                  </div>
                ))}
              </div>
            </div>

            {/* Columna derecha: Mapa */}
            <div className="col-12 col-lg-4 d-flex flex-column align-items-center" id="card-golf">
              <h1 className="mb-3 titulo-mapa">Mapa del Campo</h1>
              <h4 className="mb-3">
                Con estilo inglés, diseñada por <strong>Carlos Blasi</strong>,
                con su característico diseño de fairways anchos al pie de las sierras.
              </h4>
              <img
                src={LogoGolf}
                alt="Logo Golf Club Yacanto"
                className="img-fluid w-100 logo-golf-img rounded shadow mb-4"
              />
              <img
                src={CanchaCompletaImg}
                alt="Mapa del campo de golf"
                className="img-fluid w-100 mapa-golf-img rounded shadow mb-4"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Golf;
