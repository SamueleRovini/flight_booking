const steps = [
  "Andata",
  "Ritorno",
  "Passeggeri",
  "Bagagli",
  "Riepilogo"
];

function BookingStepper({ currentStep }) {
  return (
    <div className="mb-4">
      <div className="d-flex justify-content-between">
        {steps.map((step, index) => (
          <div
            key={index}
            className={`text-center flex-fill ${
              index <= currentStep ? "fw-bold text-primary" : "text-muted"
            }`}
          >
            {index + 1}. {step}
          </div>
        ))}
      </div>
      <hr />
    </div>
  );
}

export default BookingStepper;
