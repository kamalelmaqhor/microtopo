const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let users = [
  {
    id: 1,
    nom: "Admin",
    email: "admin@microtopo.com",
    role: "Administrateur",
    statut: "Actif",
  },
];

let projects = [];
let documents = [];
let shared = [];

app.get("/", (req, res) => {
  res.send("MICROTOPO Backend fonctionne !");
});

/* LOGIN */
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  if (email === "admin@microtopo.com" && password === "123456") {
    return res.json({
      success: true,
      user: {
        nom: "Admin",
        email: "admin@microtopo.com",
        role: "Administrateur",
      },
    });
  }

  return res.status(401).json({
    success: false,
    message: "Email ou mot de passe incorrect",
  });
});

/* USERS */
app.get("/api/users", (req, res) => {
  res.json({ message: "API USERS OK", data: users });
});

app.post("/api/users", (req, res) => {
  const user = { id: Date.now(), ...req.body };
  users.push(user);
  res.status(201).json({ message: "Utilisateur ajouté", data: user });
});

app.put("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({ message: "Utilisateur non trouvé" });
  }

  user.nom = req.body.nom;
  user.email = req.body.email;
  user.role = req.body.role;
  user.statut = req.body.statut;

  res.json({ message: "Utilisateur modifié", data: user });
});

app.delete("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);
  users = users.filter((u) => u.id !== id);
  res.json({ message: "Utilisateur supprimé" });
});

app.post("/api/users/delete-many", (req, res) => {
  const { ids } = req.body;
  users = users.filter((u) => !ids.includes(u.id));
  res.json({ message: "Utilisateurs supprimés" });
});

/* PROJECTS */
app.get("/api/projects", (req, res) => {
  res.json({ message: "API PROJECTS OK", data: projects });
});

app.post("/api/projects", (req, res) => {
  const project = { id: Date.now(), ...req.body };
  projects.push(project);
  res.status(201).json({ message: "Projet ajouté", data: project });
});

app.put("/api/projects/:id", (req, res) => {
  const id = Number(req.params.id);
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return res.status(404).json({ message: "Projet non trouvé" });
  }

  project.nom = req.body.nom;
  project.client = req.body.client;
  project.date = req.body.date;
  project.statut = req.body.statut;

  res.json({ message: "Projet modifié", data: project });
});

app.delete("/api/projects/:id", (req, res) => {
  const id = Number(req.params.id);
  projects = projects.filter((p) => p.id !== id);
  res.json({ message: "Projet supprimé" });
});

app.post("/api/projects/delete-many", (req, res) => {
  const { ids } = req.body;
  projects = projects.filter((p) => !ids.includes(p.id));
  res.json({ message: "Projets supprimés" });
});

/* DOCUMENTS */
app.get("/api/documents", (req, res) => {
  res.json({ message: "API DOCUMENTS OK", data: documents });
});

app.post("/api/documents", (req, res) => {
  const document = { id: Date.now(), ...req.body };
  documents.push(document);
  res.status(201).json({ message: "Document ajouté", data: document });
});

app.put("/api/documents/:id", (req, res) => {
  const id = Number(req.params.id);
  const document = documents.find((d) => d.id === id);

  if (!document) {
    return res.status(404).json({ message: "Document non trouvé" });
  }

  document.nom = req.body.nom;
  document.type = req.body.type;
  document.projet = req.body.projet;
  document.date = req.body.date;

  res.json({ message: "Document modifié", data: document });
});

app.delete("/api/documents/:id", (req, res) => {
  const id = Number(req.params.id);
  documents = documents.filter((d) => d.id !== id);
  res.json({ message: "Document supprimé" });
});

app.post("/api/documents/delete-many", (req, res) => {
  const { ids } = req.body;
  documents = documents.filter((d) => !ids.includes(d.id));
  res.json({ message: "Documents supprimés" });
});

/* STATS */
app.get("/api/stats", (req, res) => {
  res.json({
    projets: projects.length,
    documents: documents.length,
    utilisateurs: users.length,
    partages: shared.length,
  });
});
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  if (email === "admin@microtopo.com" && password === "123456") {
    return res.json({
      success: true,
      user: {
        nom: "Admin",
        email: "admin@microtopo.com",
        role: "Administrateur",
      },
    });
  }

  return res.status(401).json({
    success: false,
    message: "Email ou mot de passe incorrect",
  });
});

const PORT = 5002;

app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
});