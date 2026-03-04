import { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { BookingContext } from "../context/context.jsx";

import BookingStepper from "../components/ui/bookingstepper.jsx";

function Passengers() {
  const { bookingData, updateBooking } = useContext(BookingContext);
  const navigate = useNavigate();

  const numPassengers = bookingData.searchParams?.numPassengers || 1;

  const [passengers, setPassengers] = useState([]);

  useEffect(() => {
    const initialPassengers = Array.from(
      { length: numPassengers },
      () => ({ name: "", surname: "" })
    );
    setPassengers(initialPassengers);
  }, [numPassengers]);

  const handleChange = (index, field, value) => {
    const updated = [...passengers];
    updated[index][field] = value;
    setPassengers(updated);
  };

  const handleNext = () => {
    const invalid = passengers.some(p => !p.name || !p.surname);
    if (invalid) {
      alert("Inserisci nome e cognome per tutti i passeggeri");
      return;
    }

    updateBooking({ passengers });
    navigate("/booking/baggage");
  };

  return (
    <div>
      <BookingStepper currentStep={2} />

      <h2>Dati passeggeri</h2>

      {passengers.map((p, i) => (
        <div key={i} className="border p-3 mb-3 rounded">
          <h5>Passeggero {i + 1}</h5>

          <div className="mb-2">
            <label>Nome</label>
            <input
              type="text"
              className="form-control"
              value={p.name}
              onChange={e => handleChange(i, "name", e.target.value)}
            />
          </div>

          <div className="mb-2">
            <label>Cognome</label>
            <input
              type="text"
              className="form-control"
              value={p.surname}
              onChange={e => handleChange(i, "surname", e.target.value)}
            />
          </div>
        </div>
      ))}

      <button className="btn btn-primary" onClick={handleNext}>
        Avanti
      </button>
    </div>
  );
}

export default Passengers;



