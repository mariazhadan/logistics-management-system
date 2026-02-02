const express = require('express');
const { body } = require('express-validator');
const auth = require('../middleware/auth');
const { requireRole } = require('../middleware/roles');
const { validate } = require('../middleware/validate');
const router = express.Router();

router.use(auth, requireRole('admin'));

const userRules = [
  body('email').trim().isEmail().withMessage('email must be valid').normalizeEmail(),
  body('password').isLength({ min: 6 }).withMessage('password must be at least 6 chars'),
  body('role')
    .trim()
    .toLowerCase()
    .isIn(['admin', 'moderator', 'user'])
    .withMessage('role must be admin, moderator, or user'),
];

router.get('/', (req, res) => {
  res.json([]);
});

router.post('/', validate(userRules), (req, res) => {
  res.json({ ok: true });
});

router.put('/:id', validate(userRules), (req, res) => {
  const userId = req.params.id;
  res.json({ ok: true });
});

router.delete('/:id', (req, res) => {
  const userId = req.params.id;
  res.json({ ok: true });
});

module.exports = router;
