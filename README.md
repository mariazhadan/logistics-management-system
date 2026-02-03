#### Operacje CRUD
Wymaganie: Możliwość wykonywania operacji CRUD na różnych danych zgodnie ze wzorcem REST.

Pojazdy (Vehicles)
  CREATE: `backend/src/routes/vehicles.js` linia 30:
```javascript
        router.post('/', auth, requireRole('admin'), validate(vehicleRules), async (req, res) => { ... })
```       
READ: `backend/src/routes/vehicles.js` linia 20:
```javascript
    router.get('/', auth, requireRole('user', 'moderator', 'admin'), async (req, res) => { ... })
```        
UPDATE: `backend/src/routes/vehicles.js` linia 44:
```javascript
    router.put('/:id', auth, requireRole('admin'), validate(vehicleRules), async (req, res) => { ... })
```
DELETE: `backend/src/routes/vehicles.js` linia 64:
```javascript
    router.delete('/:id', auth, requireRole('admin'), async (req, res) => { ... })
```

Przesyłki (Shipments) 
CREATE: `backend/src/routes/shipments.js` linia 55:
```javascript
router.post('/', validate(shipmentCreateRules), async (req, res) => { ... })
```
READ: `backend/src/routes/shipments.js` linia 33:
```javascript
router.get('/', async (req, res) => { ... })
```
UPDATE: `backend/src/routes/shipments.js` linia 88:
```javascript
router.put('/:id', validate(shipmentUpdateRules), async (req, res) => { ... })
```
DELETE: `backend/src/routes/shipments.js` linia 121:
```javascript
router.delete('/:id', async (req, res) => { ... })
```

Użytkownicy (Users) - *Tylko dla Administratora*
Create: `backend/src/routes/users.js` linia 33 (POST /)
Read: `backend/src/routes/users.js` linia 23 (GET /)
Update: `backend/src/routes/users.js` linia 52 (PUT /:id)
Delete: `backend/src/routes/users.js` linia 81 (DELETE /:id) 

Magazyn(Warehouses)
Create: `backend/src/routes/warehouses.js` linia 16 (POST /)
Read: `backend/src/routes/warehouses.js` linia 26 (GET /)
Update: `backend/src/routes/warehouses.js` linia 40 (PUT /:id)
Delete: `backend/src/routes/warehouses.js` linia 59 (DELETE /:id) 

Wymaganie: Możliwość wyszukania danych wg wzorca.
Kod: `backend/src/routes/shipments.js` linia 38-43:
```javascript
    if (search) {
      const pattern = `%${search}%`;
      result = await db.query(
        'SELECT * FROM shipments WHERE title ILIKE $1 OR destination ILIKE $1 ...',
        [pattern]
      );
    }
```

Wymaganie: Możliwość logowania i wylogowywania.
Logowanie: `backend/src/routes/auth.js` linia 13:
```javascript
router.post('/login', async (req, res) => { ... })
```
Wylogowywanie: `backend/src/routes/auth.js` linia 64:
```javascript
router.post('/logout', (req, res) => { ... })
```

Wymaganie: Utworzenie funkcjonalności z wykorzystaniem backendowego protokołu MQTT.
Publikowanie: `backend/src/mqtt.js` linia 12 (`publish`) oraz użycie w `backend/src/routes/shipments.js` linia 65:
```javascript
publish('shipments/created', { ... });
```
Subskrypcja i Most do SSE: `backend/src/mqtt.js` linia 45:
```javascript
client.on('message', (topic, message) => { ... broadcast(event, payload); });
```
Wymaganie: Utworzenie funkcjonalności z wykorzystaniem protokołu SSE.
Backend (Strumień): `backend/src/routes/events.js` linia 6:
```javascript
router.get('/shipments', (req, res) => { ... res.setHeader('Content-Type', 'text/event-stream'); ... })
```
Frontend (Klient): `frontend/app.js` linia 54:
```javascript
const es = new EventSource('/api/events/shipments');
```

Wymaganie:Konfiguracja i wdrożenie na serwerze NGINX:
Konfiguracja: `nginx/nginx.conf`.
- Reverse Proxy: Obsługuje trasy `/api/` (kieruje do backendu) i serwuje pliki statyczne Reacta.
- Specjalna konfiguracja SSE: `nginx/nginx.conf` linia 10 (`proxy_buffering off` dla `/api/events/`).

Wymaganie: Wykorzystanie bazy danych (PostgreSQL):
- Połączenie: `backend/src/db.js`.
- Schemat: `sql/init.sql` (tabele users, warehouses, shipments, vehicles).

Wymaganie: Szyfrowanie haseł:
- Kod: `backend/src/routes/users.js` linia 36.
- iblioteka: `bcryptjs` (algorytm bcrypt).

Wymaganie: JSON Web Token i Ciasteczka:
- Generowanie: `backend/src/routes/auth.js` linia 43.
- Przechowywanie: HttpOnly Cookie (bezpieczne przed XSS), `backend/src/routes/auth.js` linia 49.
- Weryfikacja: `backend/src/middleware/auth.js`.

Wymaganie: Role użytkowników (RBAC):
- Definicja ról: 'admin', 'moderator' (baza danych, `sql/init.sql`).
- Middleware sprawdzający: `backend/src/middleware/roles.js`.
- Zastosowanie:
    - Admin: Pełen dostęp (w tym `backend/src/routes/users.js`).
    - Moderator: Dostęp do zasobów, brak dostępu do użytkowników (np. `backend/src/routes/shipments.js` linia 31).

---