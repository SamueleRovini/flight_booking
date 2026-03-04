import { useEffect, useState } from "react";
import api from "../api/axios";

import { useContext } from "react";
import { BookingContext } from "../context/context.jsx";


function MyBookings() {
  const { bookingData } = useContext(BookingContext);
  const user = bookingData.user;
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState({});

  useEffect(() => {
    if (!user) return;

    const fetchBookings = async () => {
      try {
        const res = await api.get("/bookings/user");
        setBookings(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };

    fetchBookings();
  }, [user]);

  const handleDelete = async (booking_id) => {
    try {
      await api.delete("/bookings", { data: { booking_id } });
      setBookings(bookings.filter(b => b.booking_id !== booking_id));
    } catch (err) {
      console.error(err);
      alert("Errore nella cancellazione");
    }
  };

  const toggleDetails = (booking_id) => {
    setExpanded(prev => ({ ...prev, [booking_id]: !prev[booking_id] }));
  };

  const formatPrice = (value) => Number(value).toFixed(2);

  const calculatePassengerTotal = (depPrice, retPrice, baggage) => {
    const departure = Number(depPrice) || 0;
    const ret = Number(retPrice) || 0;
    const medium = Number(baggage?.medium) || 0;
    const large = Number(baggage?.large) || 0;
    const bagTotal = medium * 10 + large * 20;

    return departure + ret + bagTotal;
  };


  if (!user) return <p>Devi fare login per vedere le tue prenotazioni.</p>;
  if (loading) return <p>Caricamento prenotazioni...</p>;
  if (bookings.length === 0) return <p>Non hai ancora prenotazioni.</p>;

  return (
    <div>
      <h2>Le mie prenotazioni</h2>
      <ul className="list-group">
        {bookings.map(b => (
          <li key={b.booking_id} className="list-group-item">
            <h5>✈️ Volo di andata</h5>
            <p>
              {b.dep_origin} → {b.dep_destination}<br />
              Partenza: {new Date(b.dep_departure).toLocaleString()}<br />
              Arrivo: {new Date(b.dep_arrival).toLocaleString()}<br />
              Prezzo per passeggero: €{formatPrice(b.dep_price)}
            </p>

            {b.return_id && (
              <>
                <h5>Volo di ritorno</h5>
                <p>
                  {b.ret_origin} → {b.ret_destination}<br />
                  Partenza: {new Date(b.ret_departure).toLocaleString()}<br />
                  Arrivo: {new Date(b.ret_arrival).toLocaleString()}<br />
                  Prezzo per passeggero: €{formatPrice(b.ret_price)}
                </p>
              </>
            )}

            <p>Passeggeri: {b.seats}</p>
            <p>Totale pagato: €{formatPrice(b.total_price)}</p>

            <button
              className="btn btn-secondary btn-sm mb-2"
              onClick={() => toggleDetails(b.booking_id)}
            >
              {expanded[b.booking_id] ? "Nascondi dettagli" : "Mostra dettagli"}
            </button>

            {expanded[b.booking_id] && (
              <div className="border p-2 mt-2 rounded">
                <h6>Dettagli passeggeri e bagagli</h6>
                {b.passengers.map((p, i) => {
                  const baggage = b.baggage?.[i] || { small: 0, medium: 0, large: 0 };
                  const total = calculatePassengerTotal(b.dep_price, b.ret_price, baggage);

                  return (
                    <p key={i}>
                      {p.first_name} {p.last_name} — Bagagli: S {baggage.small}, M {baggage.medium}, L {baggage.large} — <strong>Totale: €{formatPrice(total)}</strong>
                    </p>
                  );
                })}
              </div>
            )}

            <button
              className="btn btn-danger btn-sm mt-2"
              onClick={() => handleDelete(b.booking_id)}>
              Cancella prenotazione
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MyBookings;
