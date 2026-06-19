import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      alert("Veuillez remplir tous les champs");
      return;
    }

    if (
      email.trim().toLowerCase() === "admin@microtopo.com" &&
      password.trim() === "123456"
    ) {
      localStorage.setItem(
        "user",
        JSON.stringify({
          nom: "Admin",
          email: "admin@microtopo.com",
          role: "Administrateur",
        })
      );

      navigate("/", { replace: true });
    } else {
      alert("Email ou mot de passe incorrect");
    }
  };

  return (
    <div style={container}>
      <div style={card}>
        <h1 style={logo}>MICROTOPO</h1>

        <p style={subtitle}>
          Plateforme de Gestion des Levés Topographiques
        </p>

        <input
          type="email"
          placeholder="Adresse email"
          style={input}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Mot de passe"
          style={input}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleLogin();
          }}
        />

        <div style={forgot}>
          Mot de passe oublié ?
        </div>

        <button style={button} onClick={handleLogin}>
          Connexion
        </button>
      </div>
    </div>
  );
}

const container = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#e2e8f0",
};

const card = {
  background: "white",
  padding: "40px",
  width: "450px",
  borderRadius: "16px",
  boxShadow: "0 5px 20px rgba(0,0,0,0.08)",
  textAlign: "center",
};

const logo = {
  color: "#0f172a",
  marginBottom: "10px",
  fontSize: "42px",
  fontWeight: "bold",
};

const subtitle = {
  color: "#64748b",
  marginBottom: "25px",
};

const input = {
  width: "100%",
  padding: "14px",
  marginBottom: "15px",
  border: "1px solid #cbd5e1",
  borderRadius: "8px",
  boxSizing: "border-box",
  fontSize: "16px",
};

const forgot = {
  textAlign: "right",
  color: "#2563eb",
  cursor: "pointer",
  marginBottom: "20px",
  fontSize: "14px",
};

const button = {
  width: "100%",
  padding: "14px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "8px",
  fontWeight: "bold",
  fontSize: "16px",
  cursor: "pointer",
};

export default Login;