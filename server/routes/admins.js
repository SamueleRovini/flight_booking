const express = require("express");
const router = express.Router();
const pool = require("../config/database");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email e password obbligatorie" });
  }

  try {
    const [[admin]] = await pool.query(
      "SELECT * FROM admins WHERE email = ? AND is_active = 1",
      [email]
    );

    if (!admin) {
      return res.status(401).json({ error: "Credenziali non valide" });
    }

    const validPassword = await bcrypt.compare(password, admin.password);

    if (!validPassword) {
      return res.status(401).json({ error: "Credenziali non valide" });
    }

    const token = jwt.sign(
      { id: admin.id, role: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    await pool.query("UPDATE admins SET last_login = NOW() WHERE id = ?", [admin.id]);

    res.json({
      token,
      admin: {
        id: admin.id,
        name: admin.name,
        surname: admin.surname,
        email: admin.email,
        role: "admin"
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Errore server" });
  }
});

module.exports = router;
