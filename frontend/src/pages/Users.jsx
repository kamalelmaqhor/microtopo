import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5002/api/users";

function Users() {
  const [users, setUsers] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    nom: "",
    email: "",
    role: "Topographe",
    statut: "Actif",
  });

  const loadUsers = async () => {
    try {
      const response = await axios.get(API_URL);
      setUsers(response.data.data || []);
    } catch (error) {
      console.log("ERREUR LOAD USERS:", error);
      alert("Erreur chargement utilisateurs");
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setForm({
      nom: "",
      email: "",
      role: "Topographe",
      statut: "Actif",
    });
    setEditId(null);
  };

  const handleSave = async () => {
    if (!form.nom || !form.email || !form.role || !form.statut) {
      alert("Veuillez remplir tous les champs");
      return;
    }

    try {
      if (editId) {
        await axios.put(`${API_URL}/${editId}`, form);
        alert("Utilisateur modifié avec succès");
      } else {
        await axios.post(API_URL, form);
        alert("Utilisateur ajouté avec succès");
      }

      resetForm();
      await loadUsers();
    } catch (error) {
      console.log("ERREUR SAVE USER:", error);

      if (error.response) {
        alert(error.response.data.message || "Erreur enregistrement");
      } else {
        alert("Backend non connecté ou route incorrecte");
      }
    }
  };

  const handleEdit = (user) => {
    setEditId(user.id);
    setForm({
      nom: user.nom,
      email: user.email,
      role: user.role,
      statut: user.statut,
    });
  };

  const handleDelete = async (id) => {
    const ok = window.confirm("Voulez-vous vraiment supprimer cet utilisateur ?");
    if (!ok) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      await loadUsers();
    } catch (error) {
      console.log("ERREUR DELETE USER:", error);
      alert("Erreur suppression utilisateur");
    }
  };

  const handleSelect = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((item) => item !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleSelectAll = () => {
    if (selectedIds.length === users.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(users.map((user) => user.id));
    }
  };

  const deleteSelected = async () => {
    if (selectedIds.length === 0) {
      alert("Veuillez sélectionner au moins un utilisateur");
      return;
    }

    const ok = window.confirm("Supprimer les utilisateurs sélectionnés ?");
    if (!ok) return;

    try {
      await axios.post(`${API_URL}/delete-many`, {
        ids: selectedIds,
      });

      setSelectedIds([]);
      await loadUsers();
    } catch (error) {
      console.log("ERREUR DELETE MANY USERS:", error);
      alert("Erreur suppression sélection");
    }
  };

  return (
    <div>
      <h1 style={title}>Gestion des Utilisateurs</h1>

      <div style={card}>
        <h2 style={subtitle}>
          {editId ? "Modifier utilisateur" : "Ajouter utilisateur"}
        </h2>

        <div style={grid}>
          <input
            name="nom"
            placeholder="Nom"
            value={form.nom}
            onChange={handleChange}
            style={input}
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            style={input}
          />

          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            style={input}
          >
            <option value="Administrateur">Administrateur</option>
            <option value="Topographe">Topographe</option>
            <option value="Technicien">Technicien</option>
          </select>

          <select
            name="statut"
            value={form.statut}
            onChange={handleChange}
            style={input}
          >
            <option value="Actif">Actif</option>
            <option value="Inactif">Inactif</option>
          </select>
        </div>

        <button style={blueButton} onClick={handleSave}>
          {editId ? "Enregistrer modification" : "+ Ajouter Utilisateur"}
        </button>

        {editId && (
          <button style={grayButton} onClick={resetForm}>
            Annuler
          </button>
        )}

        <button style={redButton} onClick={deleteSelected}>
          Supprimer sélection
        </button>
      </div>

      <div style={card}>
        <table style={table}>
          <thead>
            <tr>
              <th style={th}>
                <input
                  type="checkbox"
                  onChange={handleSelectAll}
                  checked={users.length > 0 && selectedIds.length === users.length}
                />
              </th>
              <th style={th}>Nom</th>
              <th style={th}>Email</th>
              <th style={th}>Rôle</th>
              <th style={th}>Statut</th>
              <th style={th}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td style={td}>
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(user.id)}
                    onChange={() => handleSelect(user.id)}
                  />
                </td>

                <td style={td}>{user.nom}</td>
                <td style={td}>{user.email}</td>
                <td style={td}>{user.role}</td>
                <td style={td}>
                  <span style={user.statut === "Actif" ? active : inactive}>
                    {user.statut}
                  </span>
                </td>

                <td style={td}>
                  <button style={actionButton} onClick={() => handleEdit(user)}>
                    ✏️
                  </button>

                  <button
                    style={actionButton}
                    onClick={() => handleDelete(user.id)}
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}

            {users.length === 0 && (
              <tr>
                <td style={td} colSpan="6">
                  Aucun utilisateur trouvé
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const title = {
  color: "#0f172a",
  marginBottom: "25px",
};

const subtitle = {
  marginTop: 0,
  marginBottom: "18px",
};

const card = {
  background: "white",
  padding: "20px",
  borderRadius: "14px",
  marginBottom: "20px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)",
  gap: "12px",
  marginBottom: "15px",
};

const input = {
  padding: "12px",
  border: "1px solid #d1d5db",
  borderRadius: "8px",
  fontSize: "15px",
};

const blueButton = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "12px 18px",
  borderRadius: "8px",
  marginRight: "10px",
  cursor: "pointer",
  fontWeight: "bold",
};

const grayButton = {
  background: "#64748b",
  color: "white",
  border: "none",
  padding: "12px 18px",
  borderRadius: "8px",
  marginRight: "10px",
  cursor: "pointer",
  fontWeight: "bold",
};

const redButton = {
  background: "#dc2626",
  color: "white",
  border: "none",
  padding: "12px 18px",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
};

const table = {
  width: "100%",
  borderCollapse: "collapse",
};

const th = {
  textAlign: "left",
  padding: "12px",
  borderBottom: "1px solid #e5e7eb",
  color: "#0f172a",
};

const td = {
  padding: "12px",
  borderBottom: "1px solid #f1f5f9",
};

const active = {
  background: "#dcfce7",
  color: "#166534",
  padding: "6px 12px",
  borderRadius: "20px",
  fontSize: "14px",
};

const inactive = {
  background: "#fee2e2",
  color: "#991b1b",
  padding: "6px 12px",
  borderRadius: "20px",
  fontSize: "14px",
};

const actionButton = {
  border: "none",
  background: "transparent",
  cursor: "pointer",
  fontSize: "18px",
  marginRight: "10px",
};

export default Users;