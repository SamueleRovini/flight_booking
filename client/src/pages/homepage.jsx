import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";
import FlightCard from "../components/ui/flightcard.jsx";

function Homepage() {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOffers = async () => {
      try {
        const res = await api.get("/flights/offers");
        setOffers(res.data);
      } catch (err) {
        console.error(err);
        setError("Errore nel caricamento delle offerte");
      } finally {
        setLoading(false);
      }
    };

    fetchOffers();
  }, []);

  return (
    <div>
      <h1>Flight Bookings</h1>
      <p className="lead">I migliori viaggi al miglior prezzo!</p>

      <h3 className="mt-4">Top 10 offerte dei prossimi 30 giorni</h3>

      {loading && <p>Caricamento offerte...</p>}
      {error && <p className="text-danger">{error}</p>}

      {!loading && offers.length === 0 && (
        <p>Nessuna offerta disponibile al momento</p>
      )}

      {offers.length > 0 && (
        <div className="row mt-3">
          {offers.map(flight => (
            <div key={flight.id} className="col-md-4 mb-3">
              <FlightCard flight={flight}>
                <Link
                  to={`/flights/${flight.id}`}
                  className="btn btn-outline-primary w-100"
                >
                  Dettagli
                </Link>
              </FlightCard>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Homepage;
