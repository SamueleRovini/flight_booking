import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { BookingContext } from "../context/context.jsx";

function FlightsDetails({ user }) {
  const { id } = useParams();
  const navigate = useNavigate(); 
  const { updateBooking } = useContext(BookingContext); 
  
  const [flight, setFlight] = useState(null);
  const [seats, setSeats] = useState(1);
  const [bookingMessage, setBookingMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(""); 

  const totalPrice = flight ? flight.price * seats : 0;

  useEffect(() => {
    const fetchFlight = async () => {
      try {
        const res = await api.get(`/flights/${id}`);
        setFlight(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("Errore nel caricamento del volo");
        setLoading(false);
      }
    };

    fetchFlight();
  }, [id]);

  const handleBooking = () => {
    if (!user) {
      setBookingMessage("Devi fare login per prenotare");
      return;
    }

    if (seats > flight.available_seats) {
    setBookingMessage("Posti disponibili insufficienti");
    return;
  }

    updateBooking({
      isReturn: false,
      searchParams: {
        origin: flight.origin,
        destination: flight.destination,
        date: flight.departure,
        returnDate: null,
        numPassengers: seats
      },
      departureFlight: flight,
      returnFlight: null
    });

    navigate("/booking/passengers");
  };


  if (loading) return <p>Caricamento volo...</p>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <div>
      <h2 className="mb-3">{flight.origin} → {flight.destination}</h2>

      <ul className="list-group mb-3">
        <li className="list-group-item"><strong>Partenza:</strong> {new Date(flight.departure).toLocaleString()}</li>
        <li className="list-group-item"><strong>Arrivo:</strong> {new Date(flight.arrival).toLocaleString()}</li>
        <li className="list-group-item"><strong>Prezzo:</strong> €{flight.price}</li>
        <p>
          <strong>Numero passeggeri:</strong> {seats}
        </p>
        <p>
          <strong>Prezzo totale:</strong> € {Number(totalPrice).toFixed(2)}
        </p>
      </ul>

      <div className="mb-3">
        <label className="form-label">Numero di posti:</label>
        <input
          type="number"
          className="form-control"
          min="1"
          value={seats}
          onChange={(e) => setSeats(Number(e.target.value))}
        />
      </div>

      <button className="btn btn-primary mb-3" onClick={handleBooking}>
        Prenota
      </button>

      {bookingMessage && <p className="mt-2">{bookingMessage}</p>}
    </div>
  );
}

export default FlightsDetails;


