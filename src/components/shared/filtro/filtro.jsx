import { useState } from "react";
import Habitaciones from '../../../hooks/habitaciones'
import './filtro.css';

const tipos = [...new Set(Habitaciones.map(habitacion => habitacion.tipo))];
const ubicaciones = [...new Set(Habitaciones.map(habitacion => habitacion.piso))];
const cantidadPersonas = [...new Set(Habitaciones.map(habitacion => habitacion.maxpersonas))].sort((a, b) => a - b);

export default function Filtro({ onBuscar }) {
    const [tipo, setTipo] = useState("");
    const [ubicacionSeleccionada, setUbicacionSeleccionada] = useState("");
    const [pasillo, setPasillo] = useState("");
    const [personas, setPersonas] = useState("");

    const habitacionesFiltradas = ubicacionSeleccionada
        ? Habitaciones.filter(h => h.piso === ubicacionSeleccionada)
        : Habitaciones;
    const opcionesDependientes = [...new Set(habitacionesFiltradas.map(h => h.pasillo))];

    const handleSubmit = (e) => {
        e.preventDefault();
        onBuscar({
            tipo,
            ubicacion: ubicacionSeleccionada,
            pasillo,
            personas
        });
    };

    const handleReset = () => {
        setTipo("");
        setUbicacionSeleccionada("");
        setPasillo("");
        setPersonas("");

        onBuscar({
            tipo: "",
            ubicacion: "",
            pasillo: "",
            personas: ""
        });
    };

    return (
        <div className="container my-4 sticky-top pt-3" style={{ top: '70px', zIndex: 1000 }}>
            {/* Botón de toggle (solo visible en mobile) */}
            <button
                className="boton-yacanto"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#filtroCollapse"
                aria-expanded="false"
                aria-controls="filtroCollapse"
            >
                Filtrar habitaciones
            </button>

            {/* Collapse (en desktop siempre visible) */}
            <div className="collapse d-md-block" id="filtroCollapse">
                <form
                    onSubmit={handleSubmit}
                    className="row g-3 align-items-end bg-white p-3 rounded shadow-sm filtro-container"
                >
                    <div className="col-md-3">
                        <label className="form-label">Tipo</label>
                        <select
                            className="form-select"
                            value={tipo}
                            onChange={e => setTipo(e.target.value)}
                        >
                            <option value="">Seleccionar tipo</option>
                            {tipos.map(tipo => (
                                <option key={tipo} value={tipo}>{tipo}</option>
                            ))}
                        </select>
                    </div>
                    <div className="col-md-3">
                        <label className="form-label">Ubicación</label>
                        <select
                            className="form-select"
                            value={ubicacionSeleccionada}
                            onChange={e => setUbicacionSeleccionada(e.target.value)}
                        >
                            <option value="">Seleccionar ubicación</option>
                            {ubicaciones.map(ubicacion => (
                                <option key={ubicacion} value={ubicacion}>{ubicacion}</option>
                            ))}
                        </select>
                    </div>
                    {ubicacionSeleccionada && (
                        <div className="col-md-3">
                            <label className="form-label">Pasillo</label>
                            <select
                                className="form-select"
                                value={pasillo}
                                onChange={e => setPasillo(e.target.value)}
                            >
                                <option value="">Seleccionar pasillo</option>
                                {opcionesDependientes.map(pasillo => (
                                    <option key={pasillo} value={pasillo}>{pasillo}</option>
                                ))}
                            </select>
                        </div>
                    )}
                    <div className="col-md-3">
                        <label className="form-label">Personas</label>
                        <select
                            className="form-select"
                            value={personas}
                            onChange={e => setPersonas(e.target.value)}
                        >
                            <option value="">Seleccionar cantidad de personas</option>
                            {cantidadPersonas.map(cant => (
                                <option key={cant} value={cant}>{cant}</option>
                            ))}
                        </select>
                    </div>
                    <div className="col-12 text-end">
                        <button type="submit" className="btn btn-success me-2">
                            Buscar
                        </button>
                        <button
                            type="button"
                            className="btn btn-outline-secondary"
                            onClick={handleReset}
                        >
                            Resetear
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
