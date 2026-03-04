const express = require('express');
const router = express.Router();
const pool = require('../config/database.js');
const authenticateAdmin = require("../middleware/authAdmin.js"); // import middleware admin

router.post("/new", authenticateAdmin, async (req, res) => {
  const {
    origin,
    destination,
    departure,
    arrival,
    price,
    available_seats,
    notes
  } = req.body;

  if (!origin || !destination || !departure || !arrival || !price || !available_seats) {
    return res.status(400).json({ error: "Campi obbligatori mancanti" });
  }

  try {
    const sql = `
      INSERT INTO flights
      (origin, destination, departure, arrival, price, available_seats, notes, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
    `;

    const [result] = await pool.query(sql, [
      origin,
      destination,
      departure,
      arrival,
      price,
      available_seats,
      notes || null
    ]);

    res.status(201).json({
      message: "Volo aggiunto con successo",
      flightId: result.insertId
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Errore server durante creazione volo" });
  }
});

router.get('/research', async (req, res) => {
  const {
    origin,
    destination,
    startDate,
    endDate,
    sortBy = "departure",
    order = "asc"
  } = req.query;

  const allowedSort = ["departure", "price", "available_seats"];
  const allowedOrder = ["asc", "desc"];

  if (!allowedSort.includes(sortBy)) {
    return res.status(400).json({ error: "Campo di ordinamento non valido" });
  }

  if (!allowedOrder.includes(order.toLowerCase())) {
    return res.status(400).json({ error: "Tipo di ordinamento non valido" });
  }

  if ((startDate && !endDate) || (!startDate && endDate)) {
    return res.status(400).json({ error: "Servono entrambe le date" });
  }

  let query = "SELECT * FROM flights WHERE 1=1";
  const params = [];

  if (origin) {
    query += " AND origin LIKE ?";
    params.push(`%${origin}%`);
  }

  if (destination) {
    query += " AND destination LIKE ?";
    params.push(`%${destination}%`);
  }

  if (startDate && endDate) {
    query += " AND DATE(departure) BETWEEN ? AND ?";
    params.push(startDate, endDate);
  }

  query += ` ORDER BY ${sortBy} ${order.toUpperCase()}`;

  try {
    const [flights] = await pool.query(query, params);
    res.json(flights);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Errore nel server" });
  }
});

router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM flights");
    res.json(rows);
  } catch {
    res.status(500).json({ error: "Errore DB" });
  }
});

router.get('/search', async (req, res) => {
  const { origin, destination, date } = req.query;

  let sql = `
    SELECT * FROM flights
    WHERE origin LIKE ?
    AND destination LIKE ?
  `;

  const params = [
    origin ? `%${origin}%` : "%",
    destination ? `%${destination}%` : "%"
  ];

  if (date) {
    sql += " AND DATE(departure) = ?";
    params.push(date);
  }

  try {
    const [rows] = await pool.query(sql, params);
    res.json({ outbound: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Errore DB" });
  }
});

router.get("/offers", async (req, res) => {
  
  const sql = `SELECT *
     FROM flights
     WHERE departure BETWEEN NOW() AND DATE_ADD(NOW(), INTERVAL 30 DAY)
     ORDER BY price ASC
     LIMIT 10`;
  try {
    const [rows] = await pool.query(sql);
    res.json(rows);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Errore nel recupero delle offerte" });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM flights WHERE id = ?',
      [req.params.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "Volo non trovato" });
    }

    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Errore DB" });
  }
});

router.put("/:id", authenticateAdmin, async (req, res) => {
  const { id } = req.params;
  const {
    origin,
    destination,
    departure,
    arrival,
    price,
    available_seats,
    notes
  } = req.body;

  try {
    const sql = `
      UPDATE flights
      SET origin = ?, 
          destination = ?, 
          departure = ?, 
          arrival = ?, 
          price = ?, 
          available_seats = ?, 
          notes = ?,
          updated_at = NOW()
      WHERE id = ?
    `;

    const [result] = await pool.query(sql, [
      origin,
      destination,
      departure,
      arrival,
      price,
      available_seats,
      notes || null,
      id
    ]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Volo non trovato" });
    }

    res.json({ message: "Volo aggiornato con successo" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Errore aggiornamento volo" });
  }
});

module.exports = router;
