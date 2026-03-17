import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import "./Portada.css";

function Portada({ titulo, bajada, textoBoton, linkBoton, bgVideo, bgImagen, altImagen, titleImagen }) {
  return (
    <div
      className="portada position-relative text-white"
      style={{
        backgroundImage: !bgVideo && bgImagen ? `url(${bgImagen})` : "none",
        height: bgVideo ? "100vh" : "60vh",
        backgroundPosition: "center center",
        backgroundRepeat: "no-repeat",
      }}
      title={titleImagen || titulo}
      aria-label={altImagen || titulo}
    >
      {bgVideo && (
        <video
          className="portada-video"
          src={bgVideo}
          autoPlay
          muted
          loop
          title={titleImagen || titulo}
        />
      )}
      <div className="portada-overlay w-100 h-100 position-absolute top-0 start-0"></div>
      <Container className="position-relative z-2 d-flex flex-column align-items-center justify-content-center h-100 text-center ">
        <h1 className="display-4 fw-bold texto">{titulo}</h1>
        <p className="lead fw-bold textoPortada texto">{bajada}</p>
        {textoBoton && linkBoton && (
          <Link to={linkBoton} className="boton-yacanto" title={textoBoton}>
            {textoBoton}
          </Link>
        )}
      </Container>
    </div>
  );
}
export default Portada;
