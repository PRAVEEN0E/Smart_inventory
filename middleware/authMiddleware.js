const { verifyToken } = require('../utils/generateToken');

const authMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const decoded = verifyToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: error.message });
  }
};

const adminOnly = (req, res, next) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }
    next();
  } catch (error) {
    return res.status(403).json({ error: 'Unauthorized access' });
  }
};

const staffOrAdmin = (req, res, next) => {
  try {
    if (!['admin', 'staff'].includes(req.user.role)) {
      return res.status(403).json({ error: 'Staff or Admin access required' });
    }
    next();
  } catch (error) {
    return res.status(403).json({ error: 'Unauthorized access' });
  }
};

module.exports = { authMiddleware, adminOnly, staffOrAdmin };
