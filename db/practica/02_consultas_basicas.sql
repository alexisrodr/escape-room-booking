-- 1. Todo (sirve para mirar, no para el código de la app)
SELECT * FROM salas;

-- 2. Solo algunas columnas
SELECT nombre, precio_por_jugador FROM salas;

-- 3. Filtrar: dificultad 4 o más
SELECT nombre, dificultad FROM salas WHERE dificultad >= 4;

-- 4. Ordenar: de la más cara a la más barata
SELECT nombre, precio_por_jugador FROM salas ORDER BY precio_por_jugador DESC;

-- 5. Las 3 más baratas
SELECT nombre, precio_por_jugador
FROM salas
ORDER BY precio_por_jugador ASC
LIMIT 3;

-- 6. Combinar condiciones: activas donde caben exactamente 4 jugadores
SELECT nombre, min_jugadores, max_jugadores
FROM salas
WHERE activa AND min_jugadores <= 4 AND max_jugadores >= 4;

-- 7. Columna calculada con alias: precio total para 4 jugadores
SELECT nombre, precio_por_jugador * 4 AS precio_para_4
FROM salas
ORDER BY precio_para_4;

-- 8. Paginar: la segunda página de 2 salas, ordenadas por id
SELECT id, nombre FROM salas ORDER BY id LIMIT 2 OFFSET 2;

-- 9. Valores distintos de dificultad
SELECT DISTINCT dificultad FROM salas ORDER BY dificultad;

-- Las salas activas que duran 75 minutos o menos, ordenadas por nombre.
SELECT nombre, min_jugadores, max_jugadores
FROM salas
WHERE activa AND duracion_min <= 75;

--Las salas cuyo nombre empieza con «La».

SELECT *
FROM salas
WHERE nombre ILIKE 'La%';

--Las salas de dificultad 2, 3 o 5 sin usar tres OR.

SELECT *
FROM salas
WHERE dificultad IN (2, 3, 5);

--La sala más cara que esté activa. Devolvé una sola fila con nombre y precio.
SELECT nombre, precio_por_jugador
FROM salas
WHERE activa ORDER BY precio_por_jugador DESC LIMIT 1;

--Subí un 10 % el precio de las salas de dificultad 4 o más

UPDATE salas SET precio_por_jugador = precio_por_jugador * 1.10 WHERE dificultad >= 4;