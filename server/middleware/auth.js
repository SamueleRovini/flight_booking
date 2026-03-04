const jwt = require("jsonwebtoken");

function authenticateUser(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: "Token mancante" });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    if (payload.role !== "user") {
      return res.status(403).json({ error: "Accesso negato: solo utenti" });
    }

    req.user = {
      id: payload.id,
      role: payload.role
    };

    next();
  } catch (err) {
    return res.status(403).json({ error: "Token non valido" });
  }
}

module.exports = authenticateUser;
