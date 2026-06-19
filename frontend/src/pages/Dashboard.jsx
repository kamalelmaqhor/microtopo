import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Header from "../components/Header";

const API_URL = "http://localhost:5002/api/stats";

function Dashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    projets: 0,
    documents: 0,
    partages: 0,
    utilisateurs: 0,
  });

  const loadStats = async () => {
    try {
      const res = await axios.get(API_URL);
      setStats(res.data);
    } catch (error) {
      console.log("ERREUR STATS:", error);
      alert("Erreur chargement statistiques");
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  return (
    <div>
      <Header />

      <h1 style={{ marginTop: "30px" }}>Bienvenue, Admin</h1>
      <p>Tableau de bord</p>

      <div style={{ display: "flex", gap: "20px", marginTop: "25px" }}>
        <Card title="Projets" number={stats.projets} icon="📁" onClick={() => navigate("/projects")} />
        <Card title="Documents" number={stats.documents} icon="📄" onClick={() => navigate("/documents")} />
        <Card title="Partagés" number={stats.partages} icon="📤" onClick={() => alert("Page Partagés pas encore créée")} />
        <Card title="Utilisateurs" number={stats.utilisateurs} icon="👤" onClick={() => navigate("/users")} />
      </div>
    </div>
  );
}

function Card({ title, number, icon, onClick }) {
  return (
    <div style={card}>
      <div style={{ fontSize: "32px" }}>{icon}</div>
      <h3>{title}</h3>
      <h2>{number}</h2>

      <button style={linkButton} onClick={onClick}>
        Voir tous
      </button>
    </div>
  );
}

const card = {
  background: "white",
  width: "220px",
  padding: "22px",
  borderRadius: "14px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
};

const linkButton = {
  color: "#2563eb",
  background: "transparent",
  border: "none",
  cursor: "pointer",
  padding: 0,
  fontSize: "14px",
};

export default Dashboard;