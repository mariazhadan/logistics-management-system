const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET;

module.exports = (req, res, next) => {
  const token = req.cookies && req.cookies.access_token;

  if (!token) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    const { id, role, email } = payload || {};
    req.user = { id, role, email };
    return next();
  } catch (err) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
};
