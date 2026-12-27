# Gestor de reservas para salas de escape

Aplicación web para explorar salas de escape, reservar un horario y gestionar
las reservas propias. Es un proyecto de portfolio hecho con un stack fullstack
moderno, con foco en validación de datos en los bordes, tipado estricto y
accesibilidad.

> **Estado:** el frontend está completo y funciona contra una API simulada
> (MSW). El backend real con PostgreSQL es el próximo paso.

## Capturas

![Listado de salas con filtros](docs/capturas/salas.jpg)
![Detalle de una sala y formulario de reserva](docs/capturas/detalle.jpg)
![Mis reservas, con una reserva confirmada y una cancelada](docs/capturas/mis-reservas.jpg)

## Qué se puede hacer

- Explorar las salas, buscar por nombre y filtrar por dificultad y cantidad de jugadores.
- Ver el detalle de una sala en su propia URL (`/salas/:id`), que se puede compartir.
- Reservar un horario con un formulario validado: el rango de jugadores depende de la sala y la fecha tiene que ser futura.
- Ver las reservas propias y cancelarlas con una confirmación en dos pasos.
- Navegar con teclado y con lector de pantalla.

## Stack

- **Frontend:** React, TypeScript (modo estricto), Vite, React Router
- **Estilos:** Tailwind CSS v4 con tema oscuro propio
- **Datos del servidor:** TanStack Query v5
- **Formularios y validación:** React Hook Form y Zod 4
- **API simulada:** Mock Service Worker (MSW)
- **Calidad:** ESLint, Prettier y GitHub Actions (lint y typecheck en cada PR)

## Cómo correrlo

Requiere Node.js 22 o superior.

```bash
git clone https://github.com/alexisrodr/escape-room-booking
cd escape-room-booking
npm ci
npm run dev -w @escape/web
```

Abrí la dirección que muestra la terminal (normalmente `http://localhost:5173`).

Otros comandos:

```bash
npm run lint
npm run typecheck
npm run build -w @escape/web
```

## Estructura del monorepo

```
.
├── apps/
│   ├── web/        # Frontend en React
│   └── api/        # Backend en Node (pendiente; hoy se usa MSW)
├── packages/
│   └── shared/     # Esquemas de Zod y tipos compartidos (@escape/shared)
└── .github/
    └── workflows/  # CI
```

## Decisiones técnicas

- **Validación en los bordes con Zod.** Cada respuesta de la API se valida antes de usarse en la interfaz, y los esquemas viven en `packages/shared` para que el futuro backend use exactamente el mismo contrato.
- **Esquema del formulario distinto del de la API.** El formulario trabaja con fecha y hora locales; la API recibe una fecha en UTC. Una función convierte de una forma a la otra, y el esquema del formulario se construye según los límites de cada sala.
- **Caché de servidor en lugar de estado global.** Los datos remotos se manejan con TanStack Query: las reservas se invalidan después de crear o cancelar, así la lista siempre refleja el estado real.
- **Errores del servidor visibles al usuario.** Los rechazos del servidor (por ejemplo, un horario ocupado) llegan con un mensaje propio y se muestran junto al formulario.
- **Accesibilidad.** Etiquetas asociadas a cada campo, errores vinculados con `aria-describedby`, foco visible en todos los elementos interactivos y contraste revisado en la paleta.
- **Flujo de trabajo.** La rama `main` está protegida: todo cambio entra por un pull request con el CI en verde.

## Próximos pasos

- Backend en Node con PostgreSQL, migraciones y autenticación con roles.
- Tests automatizados e integración del frontend con la API real.
- Despliegue en AWS con un pipeline de CI/CD.
