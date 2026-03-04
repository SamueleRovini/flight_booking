import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { BookingContext } from "../context/context.jsx";
import api from "../api/axios";

import BookingStepper from "../components/ui/bookingstepper.jsx";

function Summary() {

  const { bookingData, resetBooking } = useContext(BookingContext);
  const navigate = useNavigate();

  if (!bookingData || !bookingData.departureFlight || !bookingData.passengers) {
    return <p>Errore: dati prenotazione incompleti</p>;
  }

  const calculateTotal = () => {
    let total = 0;
    const numPassengers = bookingData.searchParams?.numPassengers || bookingData.passengers.length;
    total += (bookingData.departureFlight.price || 0) * numPassengers;
    if (bookingData.returnFlight) {
      total += (bookingData.returnFlight.price || 0) * numPassengers;
    }
    (bookingData.baggage || []).forEach(b => {
      total += (b.medium || 0) * 10 + (b.large || 0) * 20;
    });
    return total;
  };

  const handleConfirm = async () => {
  console.log("PARTO");

  try {
    const response = await api.post("/bookings", {
      flight_id: bookingData.departureFlight.id,
      return_flight_id: bookingData.returnFlight?.id || null,
      passengers: bookingData.passengers,
      baggage: bookingData.baggage
    });
    
    navigate("/booking/success");
    console.log("RISPOSTA OK:", response);

  } catch (err) {
    console.log("ERRORE STATUS:", err.response?.status);
    console.log("ERRORE DATA:", err.response?.data);
    console.log("ERRORE COMPLETO:", err);
  }
};

  const calculatePassengerTotal = (index) => {
  const baseDeparture = Number(bookingData.departureFlight?.price || 0);
  const baseReturn = Number(bookingData.returnFlight?.price || 0);

  const baggage = bookingData.baggage?.[index] || {};
  const medium = Number(baggage.medium || 0);
  const large = Number(baggage.large || 0);

  const baggageTotal = medium * 10 + large * 20;

  const total = baseDeparture + baseReturn + baggageTotal;

  return total.toFixed(2);
};

  const formatPrice = (value) => {
    return Number(value).toFixed(2);
  };


  return (
    <div>
      <BookingStepper currentStep={4} />
      <h2>Riepilogo prenotazione</h2>

      <h4>Volo di andata</h4>
      <p>
        {bookingData.departureFlight.origin} → {bookingData.departureFlight.destination}<br />
        Partenza: {new Date(bookingData.departureFlight.departure).toLocaleString()}<br />
        Prezzo: €{bookingData.departureFlight.price}
      </p>

      {bookingData.returnFlight && (
        <>
          <h4>Volo di ritorno</h4>
          <p>
            {bookingData.returnFlight.origin} → {bookingData.returnFlight.destination}<br />
            Partenza: {new Date(bookingData.returnFlight.departure).toLocaleString()}<br />
            Prezzo: €{formatPrice(bookingData.returnFlight.price)}
          </p>
        </>
      )}

      <h4>Passeggeri</h4>
        {bookingData.passengers.map((p, i) => (
          <div key={i} className="mb-2 border p-2 rounded">
            <strong>{p.name} {p.surname}</strong><br />

            Biglietto:
            €{Number(bookingData.departureFlight.price).toFixed(2)}
            {bookingData.returnFlight && (
              <> + €{Number(bookingData.returnFlight.price).toFixed(2)}</>
            )}
            <br />

            Bagagli:
            medio {bookingData.baggage?.[i]?.medium || 0},
            grande {bookingData.baggage?.[i]?.large || 0}
            <br />

            <strong>
              Totale passeggero: €{calculatePassengerTotal(i)}
            </strong>
          </div>
        ))}

      <h4>Totale: €{formatPrice(calculateTotal())}</h4>

      <button className="btn btn-success mt-3" onClick={handleConfirm}>
        Conferma prenotazione
      </button>
    </div>
  );
}



export default Summary;
