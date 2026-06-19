import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API = "http://localhost:5002/api";

function Header() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = async (e) => {
    if (e.key !== "Enter") return;

    if (!search.trim()) {
      setResults([]);
      return;
    }

    try {
      const [projectsRes, documentsRes, usersRes] = await Promise.all([
        axios.get(`${API}/projects`),
        axios.get(`${API}/documents`),
        axios.get(`${API}/users`),
      ]);

      const allResults = [
        ...projectsRes.data.data.map((p) => ({
          type: "Projet",
          name: p.nom,
          path: "/projects",
        })),
        ...documentsRes.data.data.map((d) => ({
          type: "Document",
          name: d.nom,
          path: "/documents",
        })),
        ...usersRes.data.data.map((u) => ({
          type: "Utilisateur",
          name: u.nom,
          path: "/users",
        })),
      ];

      const filtered = allResults
        .filter((item) =>
          item.name.toLowerCase().includes(search.toLowerCase())
        )
        .sort((a, b) => a.name.localeCompare(b.name));

      setResults(filtered);
    } catch (error) {
      console.log(error);
      alert("Erreur recherche");
    }
  };

  return (
    <div style={header}>
      <div style={{ position: "relative", width: "420px" }}>
        <input
          type="text"
          placeholder="Rechercher un document, projet, utilisateur..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={handleSearch}
          style={searchInput}
        />

        {results.length > 0 && (
          <div style={resultsBox}>
            {results.map((item, index) => (
              <div
                key={index}
                style={resultItem}
                onClick={() => navigate(item.path)}
              >
                <strong>{item.name}</strong>
                <br />
                <small>{item.type}</small>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={adminBox}>
        <span style={{ fontSize: "22px" }}>🔔</span>
        <div>
          <strong>Admin</strong>
          <br />
          <span>Administrateur</span>
        </div>
      </div>
    </div>
  );
}

const header = {
  background: "white",
  padding: "16px 25px",
  borderRadius: "14px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
};

const searchInput = {
  width: "100%",
  padding: "14px 18px",
  border: "1px solid #d1d5db",
  borderRadius: "10px",
  fontSize: "15px",
};

const resultsBox = {
  position: "absolute",
  top: "55px",
  left: 0,
  right: 0,
  background: "white",
  border: "1px solid #e5e7eb",
  borderRadius: "10px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
  zIndex: 100,
};

const resultItem = {
  padding: "12px",
  cursor: "pointer",
  borderBottom: "1px solid #f1f5f9",
};

const adminBox = {
  display: "flex",
  gap: "18px",
  alignItems: "center",
};

export default Header;