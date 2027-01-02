-- 1. Salas donde caben 4 jugadores y de dificultad 3 o menos, de la más barata a la más cara
SELECT nombre, precio_por_jugador FROM salas WHERE min_jugadores AND max_jugadores >= 4 AND dificultad <= 3 ORDER BY precio_por_jugador;

-- 2. Reservas de Ana (usuario 1) con el nombre de la sala, inicio, fin y estado, ordenadas por inicio
SELECT s.nombre, r.inicio, r.fin, r.estado FROM reservas AS r JOIN salas AS s ON s.id = r.sala_id WHERE r.usuario_id = 1 ORDER BY r.inicio;

-- 3. Tiempo total ocupado por sala, solo reservas confirmadas
SELECT sala_id, sum(fin - inicio) AS ocupado FROM reservas WHERE estado = 'confirmada' GROUP BY sala_id ORDER BY sala_id;

-- 4a. Reservas que chocan con un horario nuevo en la sala 1, de 18:30 a 19:45 del 10/01
SELECT id, inicio, fin
FROM reservas
WHERE sala_id = 1
  AND estado <> 'cancelada'
  AND inicio < timestamptz '2027-01-10 19:45-03'
  AND fin    > timestamptz '2027-01-10 18:30-03'
ORDER BY inicio;

-- 4b. ¿Hay solapamiento para la sala 1, de 20:30 a 21:45 del 10/01? Devolvé un true o false
SELECT EXISTS (
  SELECT 1
  FROM reservas
  WHERE sala_id = 1
    AND estado <> 'cancelada'
    AND inicio < timestamptz '2027-01-10 21:45-03'
    AND fin    > timestamptz '2027-01-10 20:30-03'
) AS hay_solapamiento;

-- 5. Ingresos confirmados por sala, incluyendo las que no tengan
SELECT s.nombre, coalesce(sum(r.precio_total), 0) AS ingresos
FROM salas s
LEFT JOIN reservas r ON r.sala_id = s.id AND r.estado = 'confirmada'
GROUP BY s.id
ORDER BY s.id;

-- 6a. Auditoría: reservas donde fin - inicio no coincide con duración + reseteo de la sala
SELECT r.id
FROM reservas r
JOIN salas s ON s.id = r.sala_id
WHERE r.fin - r.inicio <> (s.duracion_min + s.reseteo_min) * interval '1 minute';

-- 6b. Auditoría: reservas donde el total no es precio por jugador por cantidad de jugadores
SELECT r.id
FROM reservas r
JOIN salas s ON s.id = r.sala_id
WHERE r.precio_total <> s.precio_por_jugador * r.jugadores;