const requireRole = (...roles) => (req, res, next) => {
  const role = req.user && req.user.role;

  if (roles.includes(role)) {
    return next();
  }

  return res.status(403).json({ error: 'You are not allowed to do this' });
};

module.exports = { requireRole };