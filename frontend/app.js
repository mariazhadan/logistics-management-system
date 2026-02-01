const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const meBtn = document.getElementById('meBtn');
const logoutBtn = document.getElementById('logoutBtn');
const whoami = document.getElementById('whoami');
const message = document.getElementById('message');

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
