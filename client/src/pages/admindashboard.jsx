import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();
  const admin = JSON.parse(localStorage.getItem("admin"));

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("admin");
    navigate("/admin/login");
  };

  return (
    <div>
      <h2>Area Riservata Admin</h2>

      <p>
        Benvenuto <strong>{admin?.name} {admin?.surname}</strong>
      </p>

      <div className="list-group mt-4">
        <button
          className="list-group-item list-group-item-action"
          onClick={() => navigate("/admin/flights/new")}
        >
          Aggiungi nuovo volo
        </button>

        <button
          className="list-group-item list-group-item-action"
          onClick={() => navigate("/admin/flights")}
        >
          Gestione voli
        </button>

        <button
          className="list-group-item list-group-item-action"
          onClick={() => navigate("/admin/bookings")}
        >
          Prenotazioni
        </button>

        <button
          className="list-group-item list-group-item-action list-group-item-danger"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default AdminDashboard;
