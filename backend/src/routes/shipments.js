const express = require('express');
const db = require('../db');
const auth = require('../middleware/auth');
const { requireRole } = require('../middleware/roles');

const router = express.Router();

router.use(auth, requireRole('user', 'moderator', 'admin'));

router.get('/', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM shipments ORDER BY created_at DESC');

    res.json(result.rows);
  } catch (err) {
    console.error('Error is occured:', err);
    res.status(500).json({ error: 'Server error while fetching data' });
  }
});

router.post('/', (req, res) => {
  res.json({ ok: true });
});

router.put('/:id', (req, res) => {
  const shipmentId = req.params.id;
  res.json({ ok: true });
});

router.delete('/:id', (req, res) => {
  const shipmentId = req.params.id;
  res.json({ ok: true });
});

module.exports = router;
