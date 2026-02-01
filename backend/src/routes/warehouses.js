const express = require('express');
const auth = require('../middleware/auth');
const { requireRole } = require('../middleware/roles');

const router = express.Router();

router.get('/', (req, res) => {
  res.json([]);
});

router.post('/', auth, requireRole('admin'), (req, res) => {
  res.json({ ok: true });
});

router.put('/:id', auth, requireRole('admin'), (req, res) => {
  const warehouseId = req.params.id;
  res.json({ ok: true });
});

router.delete('/:id', auth, requireRole('admin'), (req, res) => {
  const warehouseId = req.params.id;
  res.json({ ok: true });
});

module.exports = router;