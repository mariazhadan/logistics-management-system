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

const db = require('../db');
const bcrypt = require('bcryptjs');

router.get('/', async (req, res) => {
  try {
    const result = await db.query('SELECT id, email, role FROM users ORDER BY id ASC');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/', validate(userRules), async (req, res) => {
  try {
    const { email, password, role } = req.body;
    const passwordHash = await bcrypt.hash(password, 10);
    
    const result = await db.query(
      'INSERT INTO users (email, password_hash, role) VALUES ($1, $2, $3) RETURNING id, email, role',
      [email, passwordHash, role]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    if (err.code === '23505') {
       return res.status(400).json({ error: 'Email already exists' });
    }
    res.status(500).json({ error: 'Server error' });
  }
});

router.put('/:id', validate(userRules), async (req, res) => {
  try {
    const { id } = req.params;
    const { email, password, role } = req.body;
    let query, params;
    
    if (password) {
      const passwordHash = await bcrypt.hash(password, 10);
      query = 'UPDATE users SET email = $1, password_hash = $2, role = $3 WHERE id = $4 RETURNING id, email, role';
      params = [email, passwordHash, role, id];
    } else {
      query = 'UPDATE users SET email = $1, role = $2 WHERE id = $3 RETURNING id, email, role';
      params = [email, role, id];
    }

    const result = await db.query(query, params);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query('DELETE FROM users WHERE id = $1', [id]);
    
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
