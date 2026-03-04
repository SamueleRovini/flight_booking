import { useNavigate } from "react-router-dom";

import BookingStepper from "../components/ui/bookingstepper.jsx";

function Success() {
  const navigate = useNavigate();

  return (
    <div>
      <BookingStepper currentStep={5} />
      <h2>Prenotazione completata con successo!</h2>
      <p>Grazie per aver prenotato con noi.</p>

      <button
        className="btn btn-primary mt-3"
        onClick={() => navigate("/mybookings")}
      >
        Vai alle mie prenotazioni
      </button>
    </div>
  );
}

export default Success;