const express = require('express');
const { body } = require('express-validator');
const auth = require('../middleware/auth');
const { requireRole } = require('../middleware/roles');
const { validate } = require('../middleware/validate');

const router = express.Router();

const vehicleRules = [
  body('plate').trim().notEmpty().withMessage('plate is required'),
  body('type').trim().notEmpty().withMessage('type is required'),
  body('status')
    .trim()
    .toUpperCase()
    .isIn(['AVAILABLE', 'IN_USE', 'SERVICE'])
    .withMessage('status must be AVAILABLE, IN_USE, or SERVICE'),
];

router.get('/', auth, requireRole('user', 'moderator', 'admin'), (req, res) => {
  res.json([]);
});

router.post('/', auth, requireRole('admin'), validate(vehicleRules), (req, res) => {
  res.json({ ok: true });
});

router.put('/:id', auth, requireRole('admin'), validate(vehicleRules), (req, res) => {
  const vehicleId = req.params.id;
  res.json({ ok: true });
});

router.delete('/:id', auth, requireRole('admin'), (req, res) => {
  const vehicleId = req.params.id;
  res.json({ ok: true });
});

module.exports = router;
