import './fotos.css'

function Fotos({ img1, img2, img3, img4, img5 }) {
    return (
        <div className="fotos-container d-flex flex-wrap justify-content-center">
            {[img1, img2, img3, img4, img5].map((img, idx) => (
                <div className="foto-col" key={idx}>
                    <img
                        src={img}
                        alt={`Fotos sobre el hotel ${idx + 1}`}
                        className="foto w-100 p-1 rounded shadow object-fit-cover"
                    />
                </div>
            ))}
        </div>
    );
}
export default Fotos;