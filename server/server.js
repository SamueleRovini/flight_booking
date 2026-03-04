const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const port = process.env.PORT || 4000;

const usersRouter = require("./routes/users.js");
const flightsRouter = require("./routes/flights.js");
const bookingsRouter = require("./routes/bookings.js");
const adminsRouter = require("./routes/admins.js");

app.use("/users", usersRouter);
app.use("/flights", flightsRouter);
app.use("/bookings", bookingsRouter);

app.use("/admin/flights", flightsRouter);
app.use("/admin/bookings", bookingsRouter);
app.use("/admin", adminsRouter);

app.listen(port, () => {
  console.log(`Backend in esecuzione sulla porta ${port}`);
});