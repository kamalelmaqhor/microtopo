import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div
      style={{
        width: "250px",
        background: "#0f172a",
        color: "white",
        padding: "20px",
        minHeight: "100vh",
      }}
    >
      <h2>MICROTOPO</h2>
      <hr />

      <Link to="/" style={linkStyle}>🏠 Tableau de bord</Link>
      <Link to="/projects" style={linkStyle}>📁 Projets</Link>
      <Link to="/documents" style={linkStyle}>📄 Documents</Link>
      <Link to="/map" style={linkStyle}>🗺️ Carte</Link>
      <Link to="/users" style={linkStyle}>👥 Utilisateurs</Link>
      <Link to="/settings" style={linkStyle}>⚙️ Paramètres</Link>
    </div>
  );
}

const linkStyle = {
  display: "block",
  color: "white",
  textDecoration: "none",
  margin: "18px 0",
  fontSize: "18px",
};

export default Sidebar;