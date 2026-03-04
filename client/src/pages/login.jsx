import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { BookingContext } from "../context/context.jsx";
import FormCard from "../components/ui/formcard.jsx";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { loginUser } = useContext(BookingContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/users/login", { email, password });

      localStorage.removeItem("admin");
      localStorage.removeItem("adminToken");

      loginUser(res.data.user, res.data.token);
      navigate("/flights");
    } catch (err) {
      console.error(err);
      alert("Credenziali non valide");
    }
  };

  return (
    <FormCard title="Login">
      <form onSubmit={handleLogin}>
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

        <button className="btn btn-primary w-100">
          Accedi
        </button>
      </form>
    </FormCard>
  );
}

export default Login;
