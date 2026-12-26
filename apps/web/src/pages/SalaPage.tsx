import { useParams } from 'react-router';
import { DetalleSala } from '../components/DetalleSala';
import { NoEncontradaPage } from './NoEncontradaPage';

export function SalaPage() {
  const { id } = useParams();
  const salaId = Number(id);

  if (!Number.isInteger(salaId) || salaId <= 0) {
    return <NoEncontradaPage />;
  }
  return <DetalleSala id={salaId} />;
}