const express = require("express");
const router = express.Router();
const pool = require("../config/database.js");

const authenticateUser = require("../middleware/auth.js");
const authenticateAdmin = require("../middleware/authAdmin.js");

router.get("/", authenticateAdmin, async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT * FROM bookings
      ORDER BY booking_date DESC
    `);

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Errore server" });
  }
});

router.post("/", authenticateUser, async (req, res) => {
  const user_id = req.user.id;
  const { flight_id, return_flight_id, passengers, baggage } = req.body;

  let conn;
  try {
    conn = await pool.getConnection();
    await conn.beginTransaction();

    // Recupero volo
    const [[flight]] = await conn.query(
      "SELECT price, available_seats FROM flights WHERE id = ? FOR UPDATE",
      [flight_id]
    );

    if (!flight || flight.available_seats < passengers.length) {
      throw new Error("Posti non sufficienti");
    }

    let totalPrice = flight.price * passengers.length;

    if (return_flight_id) {
      const [[returnFlight]] = await conn.query(
        "SELECT price FROM flights WHERE id = ?",
        [return_flight_id]
      );
      totalPrice += (returnFlight.price || 0) * passengers.length;
    }

    // Inserisco booking
    const [bookingResult] = await conn.query(
      `INSERT INTO bookings (user_id, flight_id, return_flight_id, seats, total_price)
       VALUES (?, ?, ?, ?, ?)`,
      [user_id, flight_id, return_flight_id || null, passengers.length, totalPrice]
    );
    const bookingId = bookingResult.insertId;

    // Inserisco passeggeri
    for (const p of passengers) {
      await conn.query(
        `INSERT INTO passengers (booking_id, first_name, last_name)
         VALUES (?, ?, ?)`,
        [bookingId, p.name, p.surname]
      );
    }

    // Inserisco bagagli
    if (baggage && baggage.length > 0) {
      for (const b of baggage) {
        await conn.query(
          `INSERT INTO baggage (booking_id, flight_id, small, medium, large)
           VALUES (?, ?, ?, ?, ?)`,
          [bookingId, flight_id, b.small || 0, b.medium || 0, b.large || 0]
        );
      }
    }

    // Aggiorno posti
    await conn.query(
      "UPDATE flights SET available_seats = available_seats - ? WHERE id = ?",
      [passengers.length, flight_id]
    );

    await conn.commit();
    res.status(201).json({ message: "Prenotazione completata", bookingId });

  } catch (err) {
    if (conn) await conn.rollback();
    console.error(err);
    res.status(500).json({ error: err.message });
  } finally {
    if (conn) conn.release();
  }
});

router.get("/user", authenticateUser, async (req, res) => {
  const user_id = req.user.id;
  let conn;

  try {
    conn = await pool.getConnection();

    const sql = `
      SELECT 
        b.id AS booking_id,
        b.seats,
        b.total_price,

        f1.id AS departure_id,
        f1.origin AS dep_origin,
        f1.destination AS dep_destination,
        f1.departure AS dep_departure,
        f1.arrival AS dep_arrival,
        f1.price AS dep_price,

        f2.id AS return_id,
        f2.origin AS ret_origin,
        f2.destination AS ret_destination,
        f2.departure AS ret_departure,
        f2.arrival AS ret_arrival,
        f2.price AS ret_price

      FROM bookings b
      JOIN flights f1 ON b.flight_id = f1.id
      LEFT JOIN flights f2 ON b.return_flight_id = f2.id
      WHERE b.user_id = ?
      ORDER BY f1.departure ASC
    `;
    const [bookings] = await conn.query(sql, [user_id]);

    const detailedBookings = await Promise.all(
      bookings.map(async (b) => {
        const [passengers] = await conn.query(
          "SELECT first_name, last_name FROM passengers WHERE booking_id = ?",
          [b.booking_id]
        );

        const [baggage] = await conn.query(
          "SELECT flight_id, small, medium, large FROM baggage WHERE booking_id = ?",
          [b.booking_id]
        );

        return {
          ...b,
          passengers,
          baggage
        };
      })
    );

    res.json(detailedBookings);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Errore nel server" });
  } finally {
    if (conn) conn.release();
  }
});

router.delete("/", authenticateUser, async (req, res) => {
  const user_id = req.user.id;
  const { booking_id } = req.body;

  if (!booking_id) return res.status(400).json({ error: "Booking ID mancante" });

  let conn;

  try {
    conn = await pool.getConnection();
    await conn.beginTransaction();

    const [bookings] = await conn.query(
      "SELECT flight_id, return_flight_id, seats FROM bookings WHERE id = ? AND user_id = ?",
      [booking_id, user_id]
    );

    if (bookings.length === 0) {
      await conn.rollback();
      return res.status(404).json({ error: "Prenotazione non trovata" });
    }

    const booking = bookings[0];

    await conn.query(
      "UPDATE flights SET available_seats = available_seats + ? WHERE id = ?",
      [booking.seats, booking.flight_id]
    );

    if (booking.return_flight_id) {
      await conn.query(
        "UPDATE flights SET available_seats = available_seats + ? WHERE id = ?",
        [booking.seats, booking.return_flight_id]
      );
    }

    await conn.query(
      "DELETE FROM bookings WHERE id = ? AND user_id = ?",
      [booking_id, user_id]
    );

    await conn.commit();

    res.json({ message: "Prenotazione cancellata e posti aggiornati" });

  } catch (err) {
    if (conn) await conn.rollback();
    console.error(err);
    res.status(500).json({ error: "Errore nella cancellazione" });
  } finally {
    if (conn) conn.release();
  }
});

module.exports = router;

