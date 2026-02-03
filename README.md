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

## Instrukcja MQTT

System wykorzystuje MQTT do powiadamiania o zmianach w przesyłkach. Backend nasłuchuje na tematy `shipments/created` i `shipments/updated` (choć sam też je publikuje dla innych usług) i przekazuje je do klientów frontendowych przez SSE.

### Jak testować MQTT ręcznie
Możesz użyć dowolnego klienta MQTT (np. MQTT Explorer lub CLI `mosquitto_pub`) aby wysłać wiadomość, która pojawi się na frontendzie bez odświeżania strony.

1.  Upewnij się, że kontenery działają (`docker compose up`).
2.  Wejdź do kontenera mqtt lub użyj lokalnego klienta, jeśli masz dostęp do portu 1883.
    ```bash
    # Przykładowa komenda z poziomu hosta (jeśli masz mosquitto-clients)
    mosquitto_pub -h localhost -p 1883 -t "shipments/created" -m '{"title":"MQTT Test","status":"CREATED"}'
    ```
3.  Jeśli frontend jest otwarty, powinieneś zobaczyć nowe zdarzenie w sekcji "Live shipments".