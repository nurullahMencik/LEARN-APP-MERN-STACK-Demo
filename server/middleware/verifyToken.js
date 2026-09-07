const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../config/env");

// Token'ı hem "Authorization: Bearer <token>" hem de eski istemcilerin
// kullandığı "token: <token>" header'ından okur.
const extractToken = (req) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    return authHeader.slice(7).trim();
  }
  if (req.headers.token) {
    return String(req.headers.token).replace(/^Bearer\s+/i, "").trim();
  }
  return null;
};

const verifyToken = (req, res, next) => {
  const token = extractToken(req);

  if (!token) {
    return res.status(401).json({ message: "Yetkisiz erişim. Token yok.", code: "NO_TOKEN" });
  }

  try {
    // req.user içeriği: { id, username, isAdmin }
    req.user = jwt.verify(token, JWT_SECRET);
    return next();
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return res.status(401).json({
        message: "Oturum süreniz doldu, lütfen tekrar giriş yapın.",
        code: "TOKEN_EXPIRED",
      });
    }
    return res.status(401).json({ message: "Geçersiz token", code: "INVALID_TOKEN" });
  }
};

module.exports = verifyToken;
module.exports.extractToken = extractToken;
