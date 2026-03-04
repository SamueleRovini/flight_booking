import { useEffect, useState } from "react";
import adminApi from "../api/adminAxios";

function BookingsAdmin() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await adminApi.get("/bookings");
      setBookings(res.data);
    } catch (err) {
      console.error("Errore nel recupero prenotazioni", err);
    }
  };

  return (
    <div>
      <h2>Prenotazioni</h2>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>User ID</th>
            <th>Flight ID</th>
            <th>Return Flight</th>
            <th>Posti</th>
            <th>Prezzo Totale</th>
            <th>Data Prenotazione</th>
            <th>Note</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((b) => (
            <tr key={b.id}>
              <td>{b.id}</td>
              <td>{b.user_id}</td>
              <td>{b.flight_id}</td>
              <td>{b.return_flight_id || "-"}</td>
              <td>{b.seats}</td>
              <td>€ {b.total_price}</td>
              <td>
                {b.booking_date
                  ? new Date(b.booking_date).toLocaleString()
                  : "-"}
              </td>
              <td>{b.notes || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BookingsAdmin;
