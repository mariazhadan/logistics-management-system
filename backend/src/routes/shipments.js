const express = require('express');
const db = require('../db');
const auth = require('../middleware/auth');
const { requireRole } = require('../middleware/roles');
const { publish } = require('../mqtt');

const router = express.Router();

router.use(auth, requireRole('user', 'moderator', 'admin'));

router.get('/', async (req, res) => {
  try {
    const { search } = req.query || {};
    let result;

    if (search) {
      const pattern = `%${search}%`;
      result = await db.query(
        'SELECT * FROM shipments WHERE title ILIKE $1 OR destination ILIKE $1 ORDER BY created_at DESC',
        [pattern]
      );
    } else {
      result = await db.query('SELECT * FROM shipments ORDER BY created_at DESC');
    }

    res.json(result.rows);
  } catch (err) {
    console.error('Error is occured:', err);
    res.status(500).json({ error: 'Server error while fetching data' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { title, origin, destination, status } = req.body || {};
    const createdBy = req.user && req.user.id;
    const result = await db.query(
      'INSERT INTO shipments (title, origin, destination, status, created_by) VALUES ($1, $2, $3, $4, $5) RETURNING id, title, destination, status, created_at',
      [title, origin, destination, status || 'pending', createdBy]
    );
    const row = result.rows[0];

    publish('shipments/created', {
      id: row.id,
      title: row.title,
      destination: row.destination,
      status: row.status,
      createdAt: row.created_at,
    });

    res.status(201).json(row);
  } catch (err) {
    console.error('Error is occured:', err);
    res.status(500).json({ error: 'Server error while creating shipment' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const shipmentId = req.params.id;
    const { status } = req.body || {};
    const result = await db.query(
      'UPDATE shipments SET status = $1 WHERE id = $2 RETURNING id, status',
      [status, shipmentId]
    );
    const row = result.rows[0];

    if (!row) {
      return res.status(404).json({ error: 'Shipment not found' });
    }

    const updatedAt = new Date().toISOString();
    publish('shipments/updated', {
      id: row.id,
      status: row.status,
      updatedAt,
    });

    return res.json({ ...row, updated_at: updatedAt });
  } catch (err) {
    console.error('Error is occured:', err);
    return res.status(500).json({ error: 'Server error while updating shipment' });
  }
});

router.delete('/:id', (req, res) => {
  const shipmentId = req.params.id;
  res.json({ ok: true });
});

module.exports = router;
