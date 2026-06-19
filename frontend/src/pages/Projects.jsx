import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5002/api/projects";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    nom: "",
    client: "",
    date: "",
    statut: "En cours",
  });

  const loadProjects = async () => {
    try {
      const res = await axios.get(API_URL);
      setProjects(res.data.data || []);
    } catch (error) {
      console.log("ERREUR LOAD:", error);
      alert("Erreur lors du chargement des projets");
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    if (!form.nom || !form.client || !form.date || !form.statut) {
      alert("Veuillez remplir tous les champs");
      return;
    }

    try {
      if (editId) {
        await axios.put(`${API_URL}/${editId}`, form);
        alert("Projet modifié avec succès");
      } else {
        await axios.post(API_URL, form);
        alert("Projet ajouté avec succès");
      }

      setForm({
        nom: "",
        client: "",
        date: "",
        statut: "En cours",
      });

      setEditId(null);
      await loadProjects();
    } catch (error) {
      console.log("ERREUR SAVE:", error);

      if (error.response) {
        alert(error.response.data.message || "Erreur lors de l'enregistrement");
      } else {
        alert("Backend non connecté ou route incorrecte");
      }
    }
  };

  const handleEdit = (project) => {
    setEditId(project.id);
    setForm({
      nom: project.nom,
      client: project.client,
      date: project.date,
      statut: project.statut,
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Voulez-vous vraiment supprimer ce projet ?")) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      await loadProjects();
    } catch (error) {
      console.log("ERREUR DELETE:", error);
      alert("Erreur lors de la suppression");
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
    if (selectedIds.length === projects.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(projects.map((p) => p.id));
    }
  };

  const deleteSelected = async () => {
    if (selectedIds.length === 0) {
      alert("Veuillez sélectionner au moins un projet");
      return;
    }

    if (!window.confirm("Supprimer les projets sélectionnés ?")) return;

    try {
      await axios.post(`${API_URL}/delete-many`, {
        ids: selectedIds,
      });

      setSelectedIds([]);
      await loadProjects();
    } catch (error) {
      console.log("ERREUR DELETE MANY:", error);
      alert("Erreur lors de la suppression multiple");
    }
  };

  const cancelEdit = () => {
    setEditId(null);
    setForm({
      nom: "",
      client: "",
      date: "",
      statut: "En cours",
    });
  };

  return (
    <div>
      <h1>Gestion des Projets</h1>

      <div style={card}>
        <h2>{editId ? "Modifier le projet" : "Ajouter un projet"}</h2>

        <div style={formGrid}>
          <input
            name="nom"
            placeholder="Nom du projet"
            value={form.nom}
            onChange={handleChange}
            style={input}
          />

          <input
            name="client"
            placeholder="Client"
            value={form.client}
            onChange={handleChange}
            style={input}
          />

          <input
            name="date"
            type="date"
            value={form.date}
            onChange={handleChange}
            style={input}
          />

          <select
            name="statut"
            value={form.statut}
            onChange={handleChange}
            style={input}
          >
            <option value="En cours">En cours</option>
            <option value="Terminé">Terminé</option>
            <option value="En attente">En attente</option>
          </select>
        </div>

        <button style={btnBlue} onClick={handleSave}>
          {editId ? "Enregistrer modification" : "+ Enregistrer Projet"}
        </button>

        {editId && (
          <button style={btnGray} onClick={cancelEdit}>
            Annuler
          </button>
        )}

        <button style={btnRed} onClick={deleteSelected}>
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
                  checked={
                    projects.length > 0 &&
                    selectedIds.length === projects.length
                  }
                />
              </th>
              <th style={th}>Nom Projet</th>
              <th style={th}>Client</th>
              <th style={th}>Date</th>
              <th style={th}>Statut</th>
              <th style={th}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {projects.map((project) => (
              <tr key={project.id}>
                <td style={td}>
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(project.id)}
                    onChange={() => handleSelect(project.id)}
                  />
                </td>

                <td style={td}>{project.nom}</td>
                <td style={td}>{project.client}</td>
                <td style={td}>{project.date}</td>
                <td style={td}>
                  <span style={getStatusStyle(project.statut)}>
                    {project.statut}
                  </span>
                </td>

                <td style={td}>
                  <button style={action} onClick={() => handleEdit(project)}>
                    ✏️
                  </button>
                  <button style={action} onClick={() => handleDelete(project.id)}>
                    🗑️
                  </button>
                </td>
              </tr>
            ))}

            {projects.length === 0 && (
              <tr>
                <td style={td} colSpan="6">
                  Aucun projet trouvé
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const getStatusStyle = (statut) => {
  if (statut === "En cours") return statusGreen;
  if (statut === "Terminé") return statusBlue;
  return statusOrange;
};

const card = {
  background: "white",
  padding: "20px",
  borderRadius: "14px",
  marginBottom: "20px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
};

const formGrid = {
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

const btnBlue = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "12px 18px",
  borderRadius: "8px",
  marginRight: "10px",
  cursor: "pointer",
  fontWeight: "bold",
};

const btnGray = {
  background: "#64748b",
  color: "white",
  border: "none",
  padding: "12px 18px",
  borderRadius: "8px",
  marginRight: "10px",
  cursor: "pointer",
  fontWeight: "bold",
};

const btnRed = {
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

const action = {
  border: "none",
  background: "transparent",
  cursor: "pointer",
  fontSize: "18px",
  marginRight: "10px",
};

const statusGreen = {
  background: "#dcfce7",
  color: "#166534",
  padding: "6px 12px",
  borderRadius: "20px",
  fontSize: "14px",
};

const statusBlue = {
  background: "#dbeafe",
  color: "#1d4ed8",
  padding: "6px 12px",
  borderRadius: "20px",
  fontSize: "14px",
};

const statusOrange = {
  background: "#ffedd5",
  color: "#9a3412",
  padding: "6px 12px",
  borderRadius: "20px",
  fontSize: "14px",
};

export default Projects;