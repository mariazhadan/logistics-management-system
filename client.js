const API_BASE = process.env.API_BASE;
const EMAIL = process.env.EMAIL;
const PASSWORD = process.env.PASSWORD;

const readJson = async (res) => {
  try {
    return await res.json();
  } catch (_) {
    return null;
  }
};

const login = async () => {
  const res = await fetch(`${API_BASE}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: EMAIL, password: PASSWORD }),
  });
  const data = await readJson(res);

  if (!res.ok) {
    throw new Error(`Login failed (${res.status}): ${(data && data.error) || 'Unknown error'}`);
  }

  const setCookie = res.headers.get('set-cookie');
  if (!setCookie) {
    throw new Error('Login ok but no set-cookie header received');
  }

  const cookie = setCookie.split(';')[0];
  return cookie;
};

const fetchWarehouses = async (cookie) => {
  const res = await fetch(`${API_BASE}/api/warehouses`, {
    method: 'GET',
    headers: { Cookie: cookie },
  });
  const data = await readJson(res);

  if (!res.ok) {
    throw new Error(`Warehouses failed (${res.status}): ${(data && data.error) || 'Unknown error'}`);
  }

  return data;
};

const createShipment = async (cookie) => {
  const payload = {
    title: `Client shipment ${Date.now()}`,
    origin: 'Gdynia',
    destination: 'Warsaw',
    status: 'CREATED',
  };

  const res = await fetch(`${API_BASE}/api/shipments`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: cookie,
    },
    body: JSON.stringify(payload),
  });
  const data = await readJson(res);

  if (!res.ok) {
    throw new Error(`Create shipment failed (${res.status}): ${(data && data.error) || 'Unknown error'}`);
  }

  return data;
};

const searchShipments = async (cookie, searchTerm) => {
  const res = await fetch(`${API_BASE}/api/shipments?search=${encodeURIComponent(searchTerm)}`, {
    method: 'GET',
    headers: { Cookie: cookie },
  });
  const data = await readJson(res);

  if (!res.ok) {
    throw new Error(`Search shipments failed (${res.status}): ${(data && data.error) || 'Unknown error'}`);
  }

  return data;
};

const main = async () => {
  const cookie = await login();
  console.log('Logged in, cookie acquired');

  const warehouses = await fetchWarehouses(cookie);
  console.log('Warehouses:', warehouses);

  const shipment = await createShipment(cookie);
  console.log('Created shipment:', shipment);

  const shipments = await searchShipments(cookie, 'es');
  console.log('Search shipments (?search=es):', shipments);
};

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
