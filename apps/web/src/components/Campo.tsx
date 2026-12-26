import type { ReactNode } from 'react';
import { claseEtiqueta } from './estilos';

type CampoProps = {
  id: string;
  etiqueta: string;
  error?: string;
  children: ReactNode;
};

export const Campo = ({ id, etiqueta, error, children }: CampoProps) => {
  return (
    <div>
      <label htmlFor={id} className={claseEtiqueta}>
        {etiqueta}
      </label>
      {children}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1 text-sm text-red-300"
        >
          {error}
        </p>
      )}
    </div>
  );
};
