// verifyToken'dan SONRA kullanılmalı.
const requireAdmin = (req, res, next) => {
  if (!req.user?.isAdmin) {
    return res.status(403).json({ message: "Bu işlem için yönetici yetkisi gerekiyor." });
  }
  next();
};

module.exports = requireAdmin;
