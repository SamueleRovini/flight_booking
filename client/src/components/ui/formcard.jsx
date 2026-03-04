function FormCard({ title, children }) {
  return (
    <div className="row justify-content-center">
      <div className="col-md-5">
        <div className="card shadow">
          <div className="card-body">
            <h4 className="text-center mb-4">{title}</h4>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export default FormCard;