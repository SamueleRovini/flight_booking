import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import FormCard from "../components/ui/formcard.jsx";

function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      await api.post("/users/register", {
        username,
        email,
        password
      });

      setMessage("Registrazione completata! Ora puoi fare login.");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setMessage("Errore nella registrazione");
    }
  };

  return (
    <FormCard title="Registrazione">
      <form onSubmit={handleRegister}>
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
          />
        </div>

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

        <button className="btn btn-success w-100">
          Registrati
        </button>
      </form>

      {message && (
        <p className="mt-3 text-center">{message}</p>
      )}
    </FormCard>
  );
}

export default Register;
