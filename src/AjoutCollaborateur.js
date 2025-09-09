import React, { useState, useEffect } from "react";
import {
  Container,
  Paper,
  Box,
  Typography,
  Grid,
  Button,
  Snackbar,
  Alert,
  MenuItem,
  TextField,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import SaveIcon from "@mui/icons-material/Save";
import { useNavigate } from "react-router-dom";

export default function AjoutCollaborateur() {
  const [form, setForm] = useState({
    nom: "",
    email: "",
    date_naissance: "",
    poste: "",
    photo: null,
    date_embauche: "",
    adresse: "",
    telephone: "",
    projet_id: "",
  });
  const [projets, setProjets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:8000/api/projets")
      .then((res) => res.json())
      .then((data) => setProjets(data));
  }, []);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === "file") {
      setForm((f) => ({ ...f, photo: files[0] || null }));
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    formData.append("nom", form.nom);
    formData.append("email", form.email);
    formData.append("date_naissance", form.date_naissance);
    formData.append("poste", form.poste);
    formData.append("date_embauche", form.date_embauche);
    formData.append("adresse", form.adresse);
    formData.append("telephone", form.telephone);
    if (form.projet_id) formData.append("projet_id", form.projet_id);
    if (form.photo) formData.append("photo", form.photo);
    fetch("http://localhost:8000/api/collaborateurs", {
      method: "POST",
      body: formData,
    })
      .then(async (res) => {
        setLoading(false);
        if (res.ok) {
          setForm({
            nom: "",
            email: "",
            date_naissance: "",
            poste: "",
            photo: null,
            date_embauche: "",
            adresse: "",
            telephone: "",
            projet_id: "",
          });
          setSnackbar({
            open: true,
            message: "Collaborateur ajouté avec succès !",
            severity: "success",
          });
          setTimeout(() => navigate("/collaborateurs"), 1200);
        } else {
          const err = await res.json();
          setSnackbar({
            open: true,
            message:
              "Erreur lors de l'ajout : " + (err.error || res.statusText),
            severity: "error",
          });
        }
      })
      .catch(() => {
        setLoading(false);
        setSnackbar({
          open: true,
          message: "Erreur de connexion",
          severity: "error",
        });
      });
  };

  return (
    <Container
      maxWidth="sm"
      sx={{ display: "flex", flexDirection: "column", mb: 4 }}
    >
      <Paper
        elevation={3}
        sx={{
          width: "100%",
          borderRadius: 0,
          boxShadow: "0 4px 24px 0 rgba(60,72,88,0.10)",
          p: { xs: 2, sm: 4 },
        }}
      >
        <Box sx={{ mb: 3, textAlign: "center" }}>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              color: "#0a2342",
              letterSpacing: 1,
              mb: 0.5,
            }}
          >
            Ajouter un collaborateur
          </Typography>
          <Typography variant="subtitle2" sx={{ color: "#4f5b62" }}>
            Remplissez les informations du collaborateur
          </Typography>
        </Box>
        <form onSubmit={handleSubmit} autoComplete="off">
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <label
                htmlFor="nom-collab"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Nom
              </label>
              <input
                id="nom-collab"
                name="nom"
                type="text"
                value={form.nom}
                onChange={handleChange}
                required
                placeholder="Nom..."
                style={{
                  width: "100%",
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <label
                htmlFor="email-collab"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Email
              </label>
              <input
                id="email-collab"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="Email..."
                style={{
                  width: "100%",
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                }}
              />
            </Grid>
            <Grid item xs={18}>
              <label
                htmlFor="date-naissance-collab"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Date de naissance
              </label>
              <input
                id="date-naissance-collab"
                name="date_naissance"
                type="date"
                value={form.date_naissance}
                onChange={handleChange}
                required
                style={{
                  width: "137%",
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  marginBottom: 16,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                }}
              />
            </Grid>
            <Grid item xs={6}>
              <label
                htmlFor="poste-collab"
                style={{
                  display: "block",
                  marginLeft: 63,
                  marginBottom: 6,
                  fontWeight: 500,
                }}
              >
                Poste
              </label>
              <input
                id="poste-collab"
                name="poste"
                type="text"
                value={form.poste}
                onChange={handleChange}
                required
                placeholder="Poste..."
                style={{
                  width: "79%",
                  marginLeft: 62,
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                }}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <label
                htmlFor="photo-collab"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Photo
              </label>
              <input
                id="photo-collab"
                name="photo"
                type="file"
                accept="image/*"
                onChange={handleChange}
                style={{
                  width: "120%",
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                }}
              />
              {form.photo && (
                <div style={{ marginTop: 8 }}>
                  <img
                    src={URL.createObjectURL(form.photo)}
                    alt="Aperçu photo"
                    style={{ maxWidth: 120, maxHeight: 80, borderRadius: 4 }}
                  />
                </div>
              )}
            </Grid>
            <Grid item xs={12} sm={6}>
              <label
                htmlFor="date-embauche-collab"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Date d'embauche
              </label>
              <input
                id="date-embauche-collab"
                name="date_embauche"
                type="date"
                value={form.date_embauche}
                onChange={handleChange}
                required
                style={{
                  width: "137%",
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <label
                htmlFor="adresse-collab"
                style={{
                  marginLeft: 62,
                  display: "block",
                  marginBottom: 6,
                  fontWeight: 500,
                }}
              >
                Adresse
              </label>
              <input
                id="adresse-collab"
                name="adresse"
                type="text"
                value={form.adresse}
                onChange={handleChange}
                required
                placeholder="Adresse..."
                style={{
                  width: "78%",
                  marginLeft: 62,
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <label
                htmlFor="telephone-collab"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Téléphone
              </label>
              <input
                id="telephone-collab"
                name="telephone"
                type="text"
                value={form.telephone}
                onChange={handleChange}
                required
                placeholder="Téléphone..."
                style={{
                  width: "100%",
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <label
                htmlFor="projet-collab"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Projet associé
              </label>
              <TextField
                id="projet-collab"
                name="projet_id"
                select
                value={form.projet_id}
                onChange={handleChange}
                fullWidth
                size="small"
                variant="outlined"
                sx={{
                  width: 222,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  borderRadius: 1,
                }}
              >
                <MenuItem value="" disabled hidden={form.projet_id !== ""}>
                  Sélectionnez un projet...
                </MenuItem>
                <MenuItem value="">Aucun</MenuItem>
                {projets.map((p) => (
                  <MenuItem
                    key={p.id}
                    value={p.id}
                    style={{
                      maxWidth: "140px",
                      textOverflow: "ellipsis",
                      overflow: "hidden",
                      whiteSpace: "nowrap",
                      display: "block",
                    }}
                  >
                    {p.nom.length > 10 ? p.nom.slice(0, 10) + "..." : p.nom}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sx={{ textAlign: "center", mt: 2 }}>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                disabled={loading}
                startIcon={<AddIcon />}
                sx={{ px: 5, fontWeight: 600, fontSize: 16, borderRadius: 1 }}
              >
                {loading ? "Ajout..." : "Ajouter le collaborateur"}
              </Button>
            </Grid>
            <Grid item xs={12} sx={{ textAlign: "center", mt: 1 }}>
              <Button
                variant="text"
                color="primary"
                onClick={() => navigate("/collaborateurs")}
                sx={{
                  padding: 2.5,
                  fontWeight: 500,
                  marginTop: 1,
                  height: 30,
                  border: "1px solid #0a2342",
                  "&:hover": { backgroundColor: "rgba(93, 113, 138, 0.17)" },
                }}
              >
                Annuler
              </Button>
            </Grid>
          </Grid>
        </form>
      </Paper>
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}
