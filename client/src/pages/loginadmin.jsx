import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/adminAxios.js";
import { BookingContext } from "../context/context.jsx";
import FormCard from "../components/ui/formcard.jsx";

function LoginAdmin({ setAdminToken }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { logoutUser } = useContext(BookingContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/login", { email, password });

      logoutUser();

      localStorage.setItem("adminToken", response.data.token);
      setAdminToken(response.data.token);
      localStorage.setItem("admin", JSON.stringify(res.data.admin));

      navigate("/admin/dashboard");
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || "Errore durante il login");
    }
  };

  return (
    <FormCard title="Login Admin">
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <input
            type="email"
            className="form-control"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <input
            type="password"
            className="form-control"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
        </div>

        {error && (
          <p className="text-danger text-center">{error}</p>
        )}

        <button className="btn btn-dark w-100">
          Accedi
        </button>
      </form>
    </FormCard>
  );
}

export default LoginAdmin;
