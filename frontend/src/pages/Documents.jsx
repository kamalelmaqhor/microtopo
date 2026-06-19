import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5002/api/documents";

function Documents() {
  const [documents, setDocuments] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    nom: "",
    type: "PDF",
    projet: "",
    date: "",
  });

  const loadDocuments = async () => {
    try {
      const res = await axios.get(API_URL);
      setDocuments(res.data.data || []);
    } catch (error) {
      console.log(error);
      alert("Erreur chargement documents");
    }
  };

  useEffect(() => {
    loadDocuments();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm({
      nom: "",
      type: "PDF",
      projet: "",
      date: "",
    });
    setEditId(null);
  };

  const handleSave = async () => {
    if (!form.nom || !form.type || !form.projet || !form.date) {
      alert("Veuillez remplir tous les champs");
      return;
    }

    try {
      if (editId) {
        await axios.put(`${API_URL}/${editId}`, form);
        alert("Document modifié");
      } else {
        await axios.post(API_URL, form);
        alert("Document ajouté");
      }

      resetForm();
      await loadDocuments();
    } catch (error) {
      console.log(error);
      alert("Erreur enregistrement document");
    }
  };

  const handleEdit = (doc) => {
    setEditId(doc.id);
    setForm({
      nom: doc.nom,
      type: doc.type,
      projet: doc.projet,
      date: doc.date,
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer ce document ?")) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      await loadDocuments();
    } catch (error) {
      console.log(error);
      alert("Erreur suppression document");
    }
  };

  const handleSelect = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((x) => x !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleSelectAll = () => {
    if (selectedIds.length === documents.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(documents.map((d) => d.id));
    }
  };

  const deleteSelected = async () => {
    if (selectedIds.length === 0) {
      alert("Sélectionner au moins un document");
      return;
    }

    if (!window.confirm("Supprimer les documents sélectionnés ?")) return;

    try {
      await axios.post(`${API_URL}/delete-many`, {
        ids: selectedIds,
      });

      setSelectedIds([]);
      await loadDocuments();
    } catch (error) {
      console.log(error);
      alert("Erreur suppression sélection");
    }
  };

  return (
    <div>
      <h1>Gestion des Documents</h1>

      <div style={card}>
        <h2>{editId ? "Modifier document" : "Ajouter document"}</h2>

        <div style={grid}>
          <input
            name="nom"
            placeholder="Nom du document"
            value={form.nom}
            onChange={handleChange}
            style={input}
          />

          <select name="type" value={form.type} onChange={handleChange} style={input}>
            <option value="PDF">PDF</option>
            <option value="DXF">DXF</option>
            <option value="CSV">CSV</option>
            <option value="DOCX">DOCX</option>
            <option value="XLSX">XLSX</option>
          </select>

          <input
            name="projet"
            placeholder="Nom du projet"
            value={form.projet}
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
        </div>

        <button style={blue} onClick={handleSave}>
          {editId ? "Enregistrer modification" : "+ Ajouter Document"}
        </button>

        {editId && (
          <button style={gray} onClick={resetForm}>
            Annuler
          </button>
        )}

        <button style={red} onClick={deleteSelected}>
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
                  checked={documents.length > 0 && selectedIds.length === documents.length}
                />
              </th>
              <th style={th}>Nom</th>
              <th style={th}>Type</th>
              <th style={th}>Projet</th>
              <th style={th}>Date</th>
              <th style={th}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {documents.map((doc) => (
              <tr key={doc.id}>
                <td style={td}>
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(doc.id)}
                    onChange={() => handleSelect(doc.id)}
                  />
                </td>
                <td style={td}>{doc.nom}</td>
                <td style={td}>{doc.type}</td>
                <td style={td}>{doc.projet}</td>
                <td style={td}>{doc.date}</td>
                <td style={td}>
                  <button style={action} onClick={() => alert(`Document: ${doc.nom}`)}>
                    👁️
                  </button>
                  <button style={action} onClick={() => handleEdit(doc)}>
                    ✏️
                  </button>
                  <button style={action} onClick={() => handleDelete(doc.id)}>
                    🗑️
                  </button>
                </td>
              </tr>
            ))}

            {documents.length === 0 && (
              <tr>
                <td style={td} colSpan="6">
                  Aucun document trouvé
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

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

const blue = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "12px 18px",
  borderRadius: "8px",
  marginRight: "10px",
  cursor: "pointer",
  fontWeight: "bold",
};

const gray = {
  background: "#64748b",
  color: "white",
  border: "none",
  padding: "12px 18px",
  borderRadius: "8px",
  marginRight: "10px",
  cursor: "pointer",
  fontWeight: "bold",
};

const red = {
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

export default Documents;