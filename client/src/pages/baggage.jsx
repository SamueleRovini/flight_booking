import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { BookingContext } from "../context/context.jsx";

import BookingStepper from "../components/ui/bookingstepper.jsx";

function Baggage() {
  const { bookingData, updateBooking } = useContext(BookingContext);
  const navigate = useNavigate();

  const passengers = bookingData.passengers || [];
  const numPassengers = passengers.length;

  const [baggage, setBaggage] = useState([]);

  useEffect(() => {
    if (numPassengers === 0) return;

    const initialBaggage = Array.from({ length: numPassengers }, () => ({
      small: 1,
      medium: 0,
      large: 0
    }));

    setBaggage(
      bookingData.baggage?.length === numPassengers
        ? bookingData.baggage
        : initialBaggage
    );
  }, [numPassengers]);

  const handleChange = (index, type, value) => {
    const updated = [...baggage];
    updated[index][type] = Number(value);
    setBaggage(updated);
  };

  const handleNext = () => {
    updateBooking({ baggage });
    navigate("/booking/summary");
  };

  const calculateTotal = () => {
    let total = 0;
    const n = numPassengers;

    total += bookingData.departureFlight.price * n;
    if (bookingData.returnFlight) {
      total += bookingData.returnFlight.price * n;
    }

    baggage.forEach(b => {
      total += b.medium * 10 + b.large * 20;
    });

    return total;
  };

  const formatPrice = (value) => {
    return Number(value).toFixed(2);
  };

  return (
    <div>
      <BookingStepper currentStep={3} />
      <h2>Seleziona bagagli per passeggero</h2>

      {baggage.map((b, i) => (
        <div key={i} className="mb-3 border p-3 rounded">
          <h5>
            {passengers[i]?.name} {passengers[i]?.surname}
          </h5>

          <div className="mb-2">
            <label>Bagaglio piccolo (gratis)</label>
            <input type="number" className="form-control" value={1} readOnly />
          </div>

          <div className="mb-2">
            <label>Bagaglio medio (€10)</label>
            <input
              type="number"
              className="form-control"
              min="0"
              value={b.medium}
              onChange={e => handleChange(i, "medium", e.target.value)}
            />
          </div>

          <div className="mb-2">
            <label>Bagaglio grande (€20)</label>
            <input
              type="number"
              className="form-control"
              min="0"
              value={b.large}
              onChange={e => handleChange(i, "large", e.target.value)}
            />
          </div>
        </div>
      ))}

      <h4>Totale stimato: €{formatPrice(calculateTotal())}</h4>

      <button className="btn btn-primary" onClick={handleNext}>
        Avanti
      </button>
    </div>
  );
}

export default Baggage;
