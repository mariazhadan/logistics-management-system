const requireRole = (...roles) => (req, res, next) => {
  const role = req.user && req.user.role;

  if (roles.includes(role)) {
    return next();
  }

  return res.status(403).json({ error: 'Permission denied' });
};

module.exports = { requireRole };