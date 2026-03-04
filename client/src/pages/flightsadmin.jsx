import { useEffect, useState } from "react";
import adminApi from "../api/adminAxios";
import { useNavigate } from "react-router-dom";

function FlightsAdmin() {
  const [flights, setFlights] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchFlights();
  }, []);

  const fetchFlights = async () => {
    try {
      const res = await adminApi.get("/flights");
      setFlights(res.data);
    } catch (err) {
      console.error("Errore nel recupero voli", err);
    }
  };

  return (
    <div>
      <h2>Gestione Voli</h2>

      <button
        className="btn btn-primary mb-3"
        onClick={() => navigate("/admin/flights/new")}
      >
        Nuovo Volo
      </button>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Origine</th>
            <th>Destinazione</th>
            <th>Partenza</th>
            <th>Arrivo</th>
            <th>Prezzo</th>
            <th>Posti disponibili</th>
            <th>Note</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {flights.map((flight) => (
            <tr key={flight.id}>
              <td>{flight.id}</td>
              <td>{flight.origin}</td>
              <td>{flight.destination}</td>
              <td>{new Date(flight.departure).toLocaleString()}</td>
              <td>{new Date(flight.arrival).toLocaleString()}</td>
              <td>€ {flight.price}</td>
              <td>{flight.available_seats}</td>
              <td>{flight.notes}</td>
              <td><button onClick={() => navigate(`/admin/flights/${flight.id}`)}>Modifica</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default FlightsAdmin;
