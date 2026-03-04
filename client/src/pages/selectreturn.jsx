import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { BookingContext } from "../context/context.jsx";

import FlightCard from "../components/ui/flightcard.jsx";
import BookingStepper from "../components/ui/bookingstepper.jsx";

function SelectReturn() {
  const { bookingData, updateBooking } = useContext(BookingContext);
  const navigate = useNavigate();
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!bookingData.isReturn || !bookingData.departureFlight) {
      navigate("/booking/passengers");
      return;
    }

    const fetchFlights = async () => {
      try {
        const res = await api.get("/flights/search", {
          params: {
            origin: bookingData.searchParams.destination,
            destination: bookingData.searchParams.origin,
            date: bookingData.searchParams.returnDate
          }
        });

        setFlights(res.data.outbound);
      } catch (err) {
        console.error(err);
        setError("Errore nel caricamento dei voli di ritorno");
      } finally {
        setLoading(false);
      }
    };

    fetchFlights();
  }, [bookingData, navigate]);

  const handleSelect = (flight) => {
    updateBooking({ returnFlight: flight });
    navigate("/booking/passengers");
  };

  if (loading) return <p>Caricamento voli di ritorno...</p>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <div>
      <BookingStepper currentStep={1} />

      <h2 className="mb-4">Seleziona il volo di ritorno</h2>

      {flights.length === 0 ? (
        <p>Nessun volo disponibile per questi parametri</p>
      ) : (
        <div className="row">
          {flights.map(flight => (
            <div key={flight.id} className="col-md-6 mb-3">
              <FlightCard flight={flight}>
                <button
                  className="btn btn-success w-100"
                  onClick={() => handleSelect(flight)}
                >
                  Seleziona
                </button>
              </FlightCard>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SelectReturn;
