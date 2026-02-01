const express = require('express');
const auth = require('../middleware/auth');
const { requireRole } = require('../middleware/roles');
const router = express.Router();

router.use(auth, requireRole('admin'));

router.get('/', (req, res) => {
  res.json([]);
});

router.post('/', (req, res) => {
  res.json({ ok: true });
});

router.put('/:id', (req, res) => {
  const userId = req.params.id;
  res.json({ ok: true });
});

router.delete('/:id', (req, res) => {
  const userId = req.params.id;
  res.json({ ok: true });
});

module.exports = router;