function Settings() {
  return (
    <div>
      <h1>Paramètres</h1>

      <div style={card}>
        <h2>Informations de la plateforme</h2>

        <label style={label}>Nom de la plateforme</label>
        <input style={input} value="MICROTOPO" readOnly />

        <label style={label}>Email administrateur</label>
        <input style={input} value="admin@microtopo.com" readOnly />

        <label style={label}>Langue</label>
        <select style={input}>
          <option>Français</option>
          <option>Arabe</option>
        </select>

        <button style={button}>Enregistrer</button>
      </div>
    </div>
  );
}

const card = {
  background: "white",
  padding: "25px",
  borderRadius: "14px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
  width: "500px",
};

const label = {
  display: "block",
  marginTop: "15px",
  marginBottom: "6px",
  fontWeight: "bold",
};

const input = {
  width: "100%",
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #e5e7eb",
};

const button = {
  marginTop: "20px",
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "12px 20px",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
};

export default Settings;