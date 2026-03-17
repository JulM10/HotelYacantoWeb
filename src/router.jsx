import { Routes, Route } from 'react-router-dom';
import Restaurante from './pages/Restaurante/Restaurante';
import Home from './pages/home/Home';
import NotFound from './pages/NotFound/NotFound';
import Golf from './pages/golf/golf';
import Reserva from './pages/Reserva/reserva';
import Tarifas from './pages/tarifas/tarifas';
import Habitaciones from './pages/habitaciones/habitaciones';
import Contacto from './pages/contacto/Contacto';
import Galería from './pages/galeria/galeria';


export default function Router() {
  return (
    <Routes>      
      <Route path="/" element={<Home />} />
      <Route path="/restaurante-eventos" element={<Restaurante />} />
      <Route path="/nuestras-habitaciones" element={<Habitaciones />} />
      <Route path="/golf" element={<Golf />} />
      <Route path="/tarifas" element={<Tarifas />} />
      <Route path="/reservar" element={<Reserva />} />
      <Route path="/galeria" element={<Galería />} />
      <Route path="/contacto" element={<Contacto />} />
      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}
