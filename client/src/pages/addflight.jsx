import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/adminAxios.js";

function AddFlight() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    origin: "",
    destination: "",
    departure: "",
    arrival: "",
    price: "",
    available_seats: "",
    notes: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await api.post("/flights/new", formData);

      alert("Volo aggiunto con successo!");
      navigate("/admin/dashboard");

    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || "Errore durante creazione volo");
    }
  };

  return (
    <div>
      <h2>Aggiungi Nuovo Volo</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>

        <div className="mb-3">
          <label>Partenza</label>
          <input
            type="text"
            name="origin"
            value={formData.origin}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="mb-3">
          <label>Destinazione</label>
          <input
            type="text"
            name="destination"
            value={formData.destination}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="mb-3">
          <label>Data e Ora Partenza</label>
          <input
            type="datetime-local"
            name="departure"
            value={formData.departure}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="mb-3">
          <label>Data e Ora Arrivo</label>
          <input
            type="datetime-local"
            name="arrival"
            value={formData.arrival}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="mb-3">
          <label>Prezzo (€)</label>
          <input
            type="number"
            step="0.01"
            name="price"
            value={formData.price}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="mb-3">
          <label>Posti Disponibili</label>
          <input
            type="number"
            name="available_seats"
            value={formData.available_seats}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="mb-3">
          <label>Note</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            className="form-control"
          />
        </div>

        <button className="btn btn-primary">
          Aggiungi Volo
        </button>

      </form>
    </div>
  );
}

export default AddFlight;
