function FlightCard({ flight, children }) {
  return (
    <div className="card shadow-sm h-100">
      <div className="card-body">
        <h5>
          {flight.origin} → {flight.destination}
        </h5>

        <p className="mb-1">
          🕒 {new Date(flight.departure).toLocaleString()}
        </p>

        <p className="mb-1">
          💺 Posti: {flight.available_seats}
        </p>

        <h6 className="text-success">
          € {Number(flight.price).toFixed(2)}
        </h6>

        {children && <div className="mt-3">{children}</div>}
      </div>
    </div>
  );
}

export default FlightCard;
