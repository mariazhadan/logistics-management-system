const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const meBtn = document.getElementById('meBtn');
const logoutBtn = document.getElementById('logoutBtn');
const whoami = document.getElementById('whoami');
const message = document.getElementById('message');
const liveShipments = document.getElementById('liveShipments');
const createShipmentBtn = document.getElementById('createShipmentBtn');
const sseStatus = document.getElementById('sseStatus');

const setMessage = (text) => {
  message.textContent = text || '';
};

const setWhoAmI = (user) => {
  if (!user) {
    whoami.textContent = 'Not logged in';
    return;
  }
  whoami.textContent = `You are: ${user.email} (${user.role})`;
};

const readJson = async (res) => {
  try {
    return await res.json();
  } catch (_) {
    return null;
  }
};

const addLiveItem = (label, payload) => {
  const li = document.createElement('li');
  const time = new Date().toLocaleTimeString();
  li.textContent = `[${time}] ${label}: ${JSON.stringify(payload)}`;
  liveShipments.prepend(li);

  const maxItems = 50;
  while (liveShipments.children.length > maxItems) {
    liveShipments.removeChild(liveShipments.lastChild);
  }
};

const parseEventPayload = (data) => {
  try {
    return JSON.parse(data);
  } catch (_) {
    return { raw: data };
  }
};

if (sseStatus && liveShipments) {
  sseStatus.textContent = 'SSE: starting...';
  const es = new EventSource('/api/events/shipments');
  es.onopen = () => {
    sseStatus.textContent = 'SSE: connected';
  };
  es.onerror = () => {
    sseStatus.textContent = 'SSE: disconnected';
  };
  es.onmessage = (e) => {
    const payload = parseEventPayload(e.data);
    addLiveItem('message', payload);
  };
  es.addEventListener('shipment_created', (e) => {
    const payload = parseEventPayload(e.data);
    addLiveItem('shipment_created', payload);
  });
  es.addEventListener('shipment_updated', (e) => {
    const payload = parseEventPayload(e.data);
    addLiveItem('shipment_updated', payload);
  });
}

const fetchMe = async () => {
  setMessage('');
  const res = await fetch('/api/auth/me', {
    method: 'GET',
    credentials: 'same-origin',
  });
  const data = await readJson(res);

  if (!res.ok) {
    setWhoAmI(null);
    setMessage((data && data.error) || 'Not authorized');
    return;
  }

  setWhoAmI(data);
};

loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  setMessage('');

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'same-origin',
    body: JSON.stringify({ email, password }),
  });
  const data = await readJson(res);

  if (!res.ok) {
    setMessage((data && data.error) || 'Login failed');
    setWhoAmI(null);
    return;
  }

  setMessage('Logged in');
  await fetchMe();
});

meBtn.addEventListener('click', async () => {
  await fetchMe();
});

logoutBtn.addEventListener('click', async () => {
  setMessage('');
  const res = await fetch('/api/auth/logout', {
    method: 'POST',
    credentials: 'same-origin',
  });
  const data = await readJson(res);

  if (!res.ok) {
    setMessage((data && data.error) || 'Logout failed');
    return;
  }

  setMessage('Logged out');
  setWhoAmI(null);
});

if (createShipmentBtn) {
  createShipmentBtn.addEventListener('click', async () => {
    setMessage('Creating shipment...');
    const suffix = Math.floor(Math.random() * 10000);
    const payload = {
      title: `Test shipment ${Date.now()}-${suffix}`,
      origin: 'Gdynia',
      destination: 'Warsaw',
      status: 'pending',
    };

    const res = await fetch('/api/shipments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify(payload),
    });
    const data = await readJson(res);

    if (!res.ok) {
      setMessage((data && data.error) || 'Create shipment failed');
      return;
    }

    setMessage('Shipment created');
  });
}
