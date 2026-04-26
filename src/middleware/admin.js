const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') return next();
  res.status(403).json({ message: 'Admin access required' });
};

const trainerOrAdmin = (req, res, next) => {
  if (req.user && (req.user.role === 'admin' || req.user.role === 'trainer')) return next();
  res.status(403).json({ message: 'Trainer or Admin access required' });
};

module.exports = { adminOnly, trainerOrAdmin };
