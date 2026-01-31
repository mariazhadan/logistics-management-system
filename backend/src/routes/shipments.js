const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM shipments ORDER BY created_at DESC');

    res.json(result.rows);
  } catch (err) {
    console.error('Error is occured:', err);
    res.status(500).json({ error: 'Server error while fetching data' });
  }
});
module.exports = router;
