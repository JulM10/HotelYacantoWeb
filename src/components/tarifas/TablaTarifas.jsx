import { useState, useEffect } from 'react';
import DataTable from 'react-data-table-component';
import './TablaTarifas.css';

const TARIFFS_URL =
    import.meta.env.VITE_TARIFAS_URL ||
    `${window.location.origin}/panel-admin/data/tarifas.json`;

const columns = [
    { name: 'Número de personas / Servicio', selector: r => r.tipo, wrap: true, grow: 2 },
    { name: 'ESTÁNDAR', selector: r => r.estandar, center: true },
    { name: 'YACANTO', selector: r => r.yacanto, center: true },
];

const customStyles = {
    headCells: { style: { backgroundColor: '#444', color: '#fff', fontWeight: 'bold', fontSize: '16px', justifyContent: 'center' } },
    rows: { style: { fontSize: '15px', minHeight: '48px' } },
    cells: { style: { justifyContent: 'center' } },
};

export default function TablaTarifas() {
    const [temporada, setTemporada] = useState('baja');
    const [tarifas, setTarifas] = useState({ alta: [], baja: [] });
    const [loading, setLoading] = useState(true);
    const [errorMsg, setErrorMsg] = useState('');

    useEffect(() => {
        (async () => {
            try {
                const res = await fetch(`${TARIFFS_URL}?v=${Date.now()}`, { cache: 'no-store' });
                if (!res.ok) {
                    const txt = await res.text();
                    throw new Error(`HTTP ${res.status} – ${txt.slice(0, 140)}`);
                }
                const data = await res.json();

                setTarifas({
                    alta: Array.isArray(data?.alta) ? data.alta : [],
                    baja: Array.isArray(data?.baja) ? data.baja : [],
                });
            } catch (e) {
                console.error('Error al cargar tarifas:', e);
                setErrorMsg('No se pudieron cargar las tarifas. Verifica la URL y CORS.');
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    const tarifasTemporada = tarifas[temporada] || [];
    const habitaciones = tarifasTemporada.filter(r =>
        /habit|habitación|depto|depart/i.test((r.categoria || '').toLowerCase())
    );

    return (
        <section className="container-fluid py-4 bg-custom" aria-label="Tarifas de habitaciones y departamentos en Hotel Yacanto">
            <div className="container">
                <h1 className="fw-bold text-uppercase text-center mb-4 border-bottom">Tarifas por noche en Hotel Yacanto</h1>
                <p className="text-center mb-4">Consulta las tarifas actualizadas de habitaciones y departamentos en Hotel Yacanto, Sierras de Córdoba. Precios por noche según temporada.</p>

                <nav className="text-center mb-4" aria-label="Selector de temporada de tarifas">
                    <button
                        className={`btn btn-sm me-2 ${temporada === 'alta' ? 'btn-dark text-white' : 'btn-outline-dark'}`}
                        onClick={() => setTemporada('alta')}
                        aria-label="Ver tarifas de temporada alta"
                    >
                        Temporada alta
                    </button>
                    <button
                        className={`btn btn-sm ${temporada === 'baja' ? 'btn-success text-white' : 'btn-outline-success'}`}
                        onClick={() => setTemporada('baja')}
                        aria-label="Ver tarifas de temporada baja"
                    >
                        Temporada baja
                    </button>
                </nav>

                <main>
                    <div className="card shadow mb-4 p-3">
                        <div className="row d-flex justify-content-between contenedorGeneral">
                            <div className="d-flex col-lg-6 col-xs-12 modulacionResponsive">
                                <h2 className="fw-bold mb-3 text-uppercase h5">Habitaciones y departamentos</h2>
                            </div>
                            <div className="d-flex col-lg-6 col-xs-12 justify-content-end modulacionResponsive">
                                <p className="text-center mb-4 fw-bold textoAltaBaja">
                                    {temporada === 'alta' ? 'Vigente para temporada alta' : 'Vigente para temporada baja'}
                                </p>
                            </div>
                        </div>

                        {loading && <p className="text-center" aria-live="polite">Cargando tarifas...</p>}
                        {!!errorMsg && <p className="text-center text-danger">{errorMsg}</p>}

                        {!loading && !errorMsg && (
                            <DataTable
                                columns={columns}
                                data={habitaciones}
                                customStyles={customStyles}
                                noHeader
                                responsive
                                striped
                                highlightOnHover
                                title="Tabla de tarifas por noche"
                                aria-label="Tabla de tarifas por noche en Hotel Yacanto"
                                noDataComponent="No hay registros para mostrar"
                            />
                        )}
                    </div>
                </main>
            </div>
            <p className="text-center mt-3 fst-italic">
                El alojamiento se complementa con nuestra Media Pensión, cuyo valor adicional equivale a la mitad del precio de la habitación Single estándar. Los menores de 12 años abonan únicamente el 50%.
            </p>
        </section>
    );
}
