import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import adminApi from "../api/adminAxios";

function ModifyFlight() {
  const { id } = useParams();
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

  useEffect(() => {
    const fetchFlight = async () => {
      try {
        const res = await adminApi.get(`/flights/${id}`);
        setFormData(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchFlight();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await adminApi.put(`/flights/${id}`, formData);
      alert("Volo aggiornato!");
      navigate("/admin/flights");
    } catch (err) {
      console.error(err);
      alert("Errore aggiornamento");
    }
  };

  return (
    <div>
      <h2>Modifica Volo</h2>

      <form onSubmit={handleSubmit}>
        <input name="origin" value={formData.origin} onChange={handleChange} />
        <input name="destination" value={formData.destination} onChange={handleChange} />
        <input type="datetime-local" name="departure" value={formData.departure} onChange={handleChange} />
        <input type="datetime-local" name="arrival" value={formData.arrival} onChange={handleChange} />
        <input type="number" name="price" value={formData.price} onChange={handleChange} />
        <input type="number" name="available_seats" value={formData.available_seats} onChange={handleChange} />
        <textarea name="notes" value={formData.notes} onChange={handleChange} />

        <button type="submit">Salva modifiche</button>
      </form>
    </div>
  );
}

export default ModifyFlight;
