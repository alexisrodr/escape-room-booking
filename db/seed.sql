INSERT INTO usuarios (nombre, email) VALUES
  ('Ana Pérez', 'ana@gmail.com'),
  ('Bruno Díaz', 'bruno@outlook.com'),
  ('Carla Gómez', 'carla@gmail.com');

INSERT INTO salas
  (nombre, tematica, dificultad, duracion_min, reseteo_min, min_jugadores, max_jugadores, precio_por_jugador)
VALUES
  ('La Cripta del Faraón', 'Egipto',  3, 60, 15, 2, 6, 9500.00),
  ('Laboratorio Z',        'Zombies', 5, 75, 15, 3, 5, 12000.00),
  ('El Tesoro Pirata',     'Piratas', 2, 60, 10, 2, 8, 8000.00);

INSERT INTO reservas
  (sala_id, usuario_id, inicio, fin, jugadores, precio_total, estado)
VALUES
  (1, 1, '2027-01-10 18:00-03', '2027-01-10 19:15-03', 4, 38000.00, 'confirmada'),
  (1, 2, '2027-01-10 19:15-03', '2027-01-10 20:30-03', 3, 28500.00, 'confirmada'),
  (2, 3, '2027-01-10 20:00-03', '2027-01-10 21:30-03', 4, 48000.00, 'confirmada'),
  (3, 1, '2027-01-11 17:00-03', '2027-01-11 18:10-03', 6, 48000.00, 'confirmada'),
  (1, 3, '2027-01-11 18:00-03', '2027-01-11 19:15-03', 2, 19000.00, 'cancelada'),
  (1, 1, '2027-01-11 20:00-03', '2027-01-11 21:15-03', 5, 47500.00, 'confirmada');