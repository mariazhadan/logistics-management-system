# Logistics Management System

A full-stack web application for managing shipments, vehicles, warehouses, and users.

The project includes a React frontend, an Express backend, a PostgreSQL database, MQTT communication, SSE live updates, and NGINX configuration for deployment.

## Main Features

- CRUD operations for:
  - vehicles
  - shipments
  - users
  - warehouses
- shipment search
- login and logout
- JWT authentication
- HttpOnly cookies
- password hashing with bcrypt
- role-based access control
- real-time shipment updates with MQTT
- live frontend updates with SSE

## Tech Stack

### Backend

- Node.js
- Express.js
- PostgreSQL
- JWT
- bcryptjs
- MQTT
- Server-Sent Events (SSE)

### DevOps

- NGINX
- Docker
- Docker Compose

### Frontend

- React
- JavaScript
- Vite
- CSS

## Backend

The backend is built with Node.js and Express.

Main backend structure:

- `backend/src/routes/` — API routes
- `backend/src/middleware/` — auth, roles, validation
- `backend/src/db.js` — PostgreSQL connection
- `backend/src/mqtt.js` — MQTT logic
- `backend/src/server.js` — server entry point

Main API routes:

- `auth.js`
- `shipments.js`
- `users.js`
- `vehicles.js`
- `warehouses.js`
- `events.js`

## Database

The application uses PostgreSQL.

Database schema is defined in:

- `sql/init.sql`

Main tables:

- users
- warehouses
- shipments
- vehicles

## Real-Time Communication

The project uses MQTT and SSE for live updates.

- MQTT is used to publish shipment events
- backend listens for MQTT messages
- events are forwarded to the client with SSE
- frontend receives updates with `EventSource`

## Run the Project

Start all services with Docker Compose:

```bash
docker compose up --build
```
