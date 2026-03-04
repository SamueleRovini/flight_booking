import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Flights() {
  const [searchOrigin, setSearchOrigin] = useState("");
  const [searchDestination, setSearchDestination] = useState("");
  const [searchDate, setSearchDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [isReturn, setIsReturn] = useState(false);
  const [numPassengers, setNumPassengers] = useState(1); // nuovo

  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    navigate("/booking/departure", {
      state: {
        searchOrigin,
        searchDestination,
        searchDate,
        returnDate: isReturn ? returnDate : null,
        isReturn,
        numPassengers
      }
    });
  };

  return (
    <div>
      <h1>Cerca Voli</h1>

      <form onSubmit={handleSearch} className="row g-3 mb-4">
        <div className="col-md-5">
          <input
            type="text"
            className="form-control"
            placeholder="Origine (es. Roma)"
            value={searchOrigin}
            onChange={(e) => setSearchOrigin(e.target.value)}
            required
          />
        </div>

        <div className="col-md-5">
          <input
            type="text"
            className="form-control"
            placeholder="Destinazione (es. Milano)"
            value={searchDestination}
            onChange={(e) => setSearchDestination(e.target.value)}
            required
          />
        </div>

        <div className="col-md-3">
          <label className="form-label">Data di partenza</label>
          <input
            type="date"
            className="form-control"
            value={searchDate}
            onChange={(e) => setSearchDate(e.target.value)}
            required
          />
        </div>

        <div className="col-md-12 form-check mb-3">
          <input
            className="form-check-input"
            type="checkbox"
            id="returnFlight"
            checked={isReturn}
            onChange={(e) => setIsReturn(e.target.checked)}
          />
          <label className="form-check-label" htmlFor="returnFlight">
            Volo di ritorno
          </label>
        </div>

        {isReturn && (
          <div className="col-md-3">
            <label className="form-label">Data ritorno</label>
            <input
              type="date"
              className="form-control"
              value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)}
              required
            />
          </div>
        )}

        <div className="col-md-3">
          <label className="form-label">Numero passeggeri</label>
          <input
            type="number"
            min="1"
            max="10"
            className="form-control"
            value={numPassengers}
            onChange={(e) => setNumPassengers(parseInt(e.target.value))}
            required
          />
        </div>

        <div className="col-md-2 d-flex align-items-end">
          <button type="submit" className="btn btn-primary w-100">
            Cerca
          </button>
        </div>
      </form>
    </div>
  );
}

export default Flights;
