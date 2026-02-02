const express = require('express');
const { body } = require('express-validator');
const auth = require('../middleware/auth');
const { requireRole } = require('../middleware/roles');
const { validate } = require('../middleware/validate');

const router = express.Router();

const warehouseRules = [
  body('name').trim().notEmpty().withMessage('name is required'),
  body('city').trim().notEmpty().withMessage('city is required'),
  body('capacity').toInt().isInt({ gt: 0 }).withMessage('capacity must be > 0'),
];

router.get('/', (req, res) => {
  res.json([]);
});

router.post('/', auth, requireRole('admin'), validate(warehouseRules), (req, res) => {
  res.json({ ok: true });
});

router.put('/:id', auth, requireRole('admin'), validate(warehouseRules), (req, res) => {
  const warehouseId = req.params.id;
  res.json({ ok: true });
});

router.delete('/:id', auth, requireRole('admin'), (req, res) => {
  const warehouseId = req.params.id;
  res.json({ ok: true });
});

module.exports = router;
