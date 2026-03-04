import { useEffect, useState, useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { BookingContext } from "../context/context.jsx";

import FlightCard from "../components/ui/flightcard.jsx";
import BookingStepper from "../components/ui/bookingstepper.jsx";

function SelectOutbound() {
  const location = useLocation();
  const navigate = useNavigate();
  const { updateBooking } = useContext(BookingContext);

  const {
    searchOrigin,
    searchDestination,
    searchDate,
    returnDate,
    isReturn,
    numPassengers
  } = location.state || {};

  const [outboundFlights, setOutboundFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!searchOrigin || !searchDestination || !searchDate) {
      navigate("/flights");
      return;
    }

    const fetchFlights = async () => {
      try {
        const res = await api.get("/flights/search", {
          params: {
            origin: searchOrigin,
            destination: searchDestination,
            date: searchDate
          }
        });

        setOutboundFlights(res.data.outbound);
      } catch {
        setError("Errore nel caricamento dei voli");
      } finally {
        setLoading(false);
      }
    };

    fetchFlights();
  }, []);

  const handleStartBooking = (flight) => {
    updateBooking({
      searchParams: {
        origin: searchOrigin,
        destination: searchDestination,
        date: searchDate,
        returnDate,
        numPassengers: numPassengers || 1
      },
      isReturn,
      departureFlight: flight,
      returnFlight: null
    });

    if (isReturn) {
      navigate("/booking/return");
    } else {
      navigate("/booking/passengers");
    }
  };

  if (loading) return <p>Caricamento voli...</p>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <div>
      <BookingStepper currentStep={0} />

      <h2 className="mb-4">Seleziona il volo di andata</h2>

      <div className="row">
        {outboundFlights.map(flight => (
          <div key={flight.id} className="col-md-6 mb-3">
            <FlightCard flight={flight}>
              <button
                className="btn btn-success w-100"
                onClick={() => handleStartBooking(flight)}
              >
                Seleziona
              </button>
            </FlightCard>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SelectOutbound;
