import { zodResolver } from '@hookform/resolvers/zod';
import type { Sala } from '@escape/shared';
import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router';
import { useCrearReserva } from '../hooks/useCrearReserva';
import {
  aInicioUtc,
  crearEsquemaReserva,
  type DatosFormulario,
} from '../lib/formularioReserva';
import { claseBotonPrimario, claseCampo } from './estilos';
import { Campo } from './Campo';

export function FormularioReserva({ sala }: { sala: Sala }) {
  const { minJugadores, maxJugadores } = sala;
  const esquema = useMemo(
    () => crearEsquemaReserva({ minJugadores, maxJugadores }),
    [minJugadores, maxJugadores],
  );
  const crear = useCrearReserva();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<DatosFormulario>({
    resolver: zodResolver(esquema),
    defaultValues: { jugadores: minJugadores, fecha: '', hora: '' },
  });

  const onSubmit = handleSubmit((datos) => {
    crear.mutate(
      {
        salaId: sala.id,
        jugadores: datos.jugadores,
        inicio: aInicioUtc(datos.fecha, datos.hora),
      },
      {
        onSuccess: () =>
          reset({ jugadores: minJugadores, fecha: '', hora: '' }),
        onError: (error) =>
          setError('root.serverError', { message: error.message }),
      },
    );
  });

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="space-y-4 rounded-lg border border-primary-500 bg-primary-900 p-4"
    >
      <h2 className="text-lg font-semibold text-white">Reservar esta sala</h2>

      <Campo
        id="jugadores"
        etiqueta={`Jugadores (${minJugadores}–${maxJugadores})`}
        error={errors.jugadores?.message}
      >
        <input
          id="jugadores"
          type="number"
          className={claseCampo}
          aria-invalid={errors.jugadores ? 'true' : undefined}
          aria-describedby={errors.jugadores ? 'jugadores-error' : undefined}
          {...register('jugadores', { valueAsNumber: true })}
        />
      </Campo>

      <Campo id="fecha" etiqueta={`Fecha`} error={errors.fecha?.message}>
        <input
          id="fecha"
          type="date"
          className={claseCampo}
          aria-invalid={errors.fecha ? 'true' : undefined}
          aria-describedby={errors.fecha ? 'fecha-error' : undefined}
          {...register('fecha')}
        />
      </Campo>

      <Campo id="hora" etiqueta={`Hora`} error={errors.hora?.message}>
        <input
          id="hora"
          type="time"
          className={claseCampo}
          aria-invalid={errors.hora ? 'true' : undefined}
          aria-describedby={errors.hora ? 'hora-error' : undefined}
          {...register('hora')}
        />
      </Campo>

      <button
        type="submit"
        disabled={crear.isPending}
        className={claseBotonPrimario}
      >
        {crear.isPending ? 'Reservando…' : 'Confirmar reserva'}
      </button>

      {errors.root?.serverError && (
        <p role="alert" className="text-sm text-red-300">
          {errors.root.serverError.message}
        </p>
      )}
      {crear.isSuccess && (
        <p role="status" className="text-sm text-emerald-300">
          Reserva #{crear.data.id} confirmada.{' '}
          <Link to="/mis-reservas" className="text-brand underline">
            Ver mis reservas
          </Link>
        </p>
      )}
    </form>
  );
}
