import { useState } from "react";
import api from "../api/axios.js";
import FlightCard from "../components/ui/flightcard.jsx";

function FlightsResearch() {
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [flights, setFlights] = useState([]);
  const [error, setError] = useState("");
  const [sortBy, setSortBy] = useState("departure");
  const [order, setOrder] = useState("asc");

  const handleSearch = async (e) => {
    e.preventDefault();
    setError("");
    setFlights([]);

    if ((startDate && !endDate) || (!startDate && endDate)) {
      setError("Servono entrambe le date per filtrare per periodo");
      return;
    }

    try {
      const res = await api.get("/flights/research", {
        params: {
          origin,
          destination,
          startDate,
          endDate,
          sortBy,
          order
        }
      });

      if (!res.data || res.data.length === 0) {
        setError("Nessun volo trovato con i criteri inseriti");
      } else {
        setFlights(res.data);
      }
    } catch (err) {
      console.error(err);
      setError("Errore durante la ricerca dei voli");
    }
  };

  return (
    <div>
      <h2 className="mb-4">Ricerca voli disponibili</h2>

      <form onSubmit={handleSearch} className="mb-4">
        <div className="row g-2 mb-2">

          <div className="col-md-3">
            <input
              type="text"
              placeholder="Città di partenza"
              value={origin}
              onChange={e => setOrigin(e.target.value)}
              className="form-control"
            />
          </div>

          <div className="col-md-3">
            <input
              type="text"
              placeholder="Città di arrivo"
              value={destination}
              onChange={e => setDestination(e.target.value)}
              className="form-control"
            />
          </div>

          <div className="col-md-3 d-flex">
            <input
              type="date"
              value={startDate}
              onChange={e => setStartDate(e.target.value)}
              className="form-control me-1"
            />
            <input
              type="date"
              value={endDate}
              onChange={e => setEndDate(e.target.value)}
              className="form-control"
            />
          </div>

          <div className="col-md-2">
            <select
              className="form-select"
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
            >
              <option value="departure">Data</option>
              <option value="price">Prezzo</option>
              <option value="available_seats">Posti</option>
            </select>
          </div>

          <div className="col-md-1">
            <select
              className="form-select"
              value={order}
              onChange={e => setOrder(e.target.value)}
            >
              <option value="asc">Crescente</option>
              <option value="desc">Decrescente</option>
            </select>
          </div>

          <div className="col-md-12 mt-2">
            <button type="submit" className="btn btn-primary w-100">
              Cerca
            </button>
          </div>

        </div>
      </form>

      {error && <p className="text-danger">{error}</p>}

      {flights.length > 0 && (
        <div className="row">
          {flights.map(f => (
            <div key={f.id} className="col-md-6 mb-3">
              <FlightCard flight={f} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FlightsResearch;
