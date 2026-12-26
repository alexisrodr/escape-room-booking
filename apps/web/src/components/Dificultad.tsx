export function Dificultad({ nivel }: { nivel: number }) {
  return (
    <span
      role="img"
      aria-label={`Dificultad ${nivel} de 5`}
      className="inline-flex items-center gap-1"
    >
      {Array.from({ length: 5 }, (_, i) => (
        <span
          key={i}
          className={`h-2 w-4 rounded-full ${i < nivel ? 'bg-brand' : 'bg-primary-500'}`}
        />
      ))}
    </span>
  );
}
