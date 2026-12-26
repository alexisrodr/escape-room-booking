import { Navigate, Route, Routes } from 'react-router';
import { Layout } from './components/Layout';
import { MisReservasPage } from './pages/MisReservasPage';
import { NoEncontradaPage } from './pages/NoEncontradaPage';
import { SalaPage } from './pages/SalaPage';
import { SalasPage } from './pages/SalasPage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/salas" replace />} />
        <Route path="salas" element={<SalasPage />} />
        <Route path="salas/:id" element={<SalaPage />} />
        <Route path="mis-reservas" element={<MisReservasPage />} />
        <Route path="*" element={<NoEncontradaPage />} />
      </Route>
    </Routes>
  );
}