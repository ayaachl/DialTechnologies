import React, { useState } from 'react';
import { Container, Paper, Box, Typography, Grid, Button, Snackbar, Alert } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';

export default function AjoutClient() {
  const [form, setForm] = useState({
    nom: '',
    email: '',
    secteurActivite: '',
    logo: null, // contiendra le fichier
    mdp: '',
    adresse: '',
    telephone: '',
  });
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === 'file') {
      setForm(f => ({ ...f, logo: files[0] || null }));
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    formData.append('nom', form.nom);
    formData.append('email', form.email);
    formData.append('secteurActivite', form.secteurActivite);
    formData.append('mdp', form.mdp);
    formData.append('adresse', form.adresse);
    formData.append('telephone', form.telephone);
    if (form.logo) {
      formData.append('logo', form.logo);
    }
    fetch('http://localhost:8000/api/clients', {
      method: 'POST',
      body: formData
    })
      .then(async res => {
        setLoading(false);
        if (res.ok) {
          setForm({ nom: '', email: '', secteurActivite: '', logo: null, mdp: '', adresse: '', telephone: '' });
          setSnackbar({ open: true, message: 'Client ajouté avec succès !', severity: 'success' });
          setTimeout(() => navigate('/clients'), 1200);
        } else {
          const err = await res.json();
          setSnackbar({ open: true, message: 'Erreur lors de l\'ajout du client : ' + (err.error || res.statusText), severity: 'error' });
        }
      })
      .catch(() => {
        setLoading(false);
        setSnackbar({ open: true, message: 'Erreur de connexion', severity: 'error' });
      });
  };

  return (
    <Container maxWidth='sm' sx={{ display: 'flex', flexDirection: 'column', mb: 4 }}>
      <Paper elevation={3} sx={{ width: '100%', borderRadius: 0, boxShadow: '0 4px 24px 0 rgba(60,72,88,0.10)', p: { xs: 2, sm: 4 } }}>
        <Box sx={{ mb: 3, textAlign: 'center' }}>
          <Typography variant="h5" sx={{ fontWeight: 700, color: '#0a2342', letterSpacing: 1, mb: 0.5 }}>
            Ajouter un client
          </Typography>
          <Typography variant="subtitle2" sx={{ color: '#4f5b62' }}>
            Remplissez les informations du client
          </Typography>
        </Box>
        <form onSubmit={handleSubmit} autoComplete="off">
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <label htmlFor="nom-client" style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>Nom</label>
              <input
                id="nom-client"
                name="nom"
                type="text"
                value={form.nom}
                onChange={handleChange}
                required
                placeholder="Nom du client..."
                style={{
                  width: '100%',
                  fontSize: 16,
                  borderRadius: 8,
                  border: '1.5px solid rgb(208, 208, 208)',
                  background: '#f9f6ff',
                  marginBottom: 0,
                  padding: '12px 14px',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                  outline: 'none',
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <label htmlFor="email-client" style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>Email</label>
              <input
                id="email-client"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="Email..."
                style={{
                  width: '100%',
                  fontSize: 16,
                  borderRadius: 8,
                  border: '1.5px solid rgb(208, 208, 208)',
                  background: '#f9f6ff',
                  marginBottom: 0,
                  padding: '12px 14px',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                  outline: 'none',
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <label htmlFor="adresse-client" style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>Adresse</label>
              <input
                id="adresse-client"
                name="adresse"
                type="text"
                value={form.adresse}
                onChange={handleChange}
                required
                placeholder="Adresse..."
                style={{
                  width: '100%',
                  fontSize: 16,
                  borderRadius: 8,
                  border: '1.5px solid rgb(208, 208, 208)',
                  background: '#f9f6ff',
                  marginBottom: 0,
                  padding: '12px 14px',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                  outline: 'none',
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <label htmlFor="telephone-client" style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>Téléphone</label>
              <input
                id="telephone-client"
                name="telephone"
                type="text"
                value={form.telephone}
                onChange={handleChange}
                required
                placeholder="Téléphone..."
                style={{
                  width: '100%',
                  fontSize: 16,
                  borderRadius: 8,                  
                  border: '1.5px solid rgb(208, 208, 208)',
                  background: '#f9f6ff',
                  marginBottom: 0,
                  padding: '12px 14px',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                  outline: 'none',
                }}
              />
            </Grid>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <label htmlFor="logo-client" style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>Logo</label>
                <input
                  id="logo-client"
                  name="logo"
                  type="file"
                  accept="image/*"
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    fontSize: 16,
                    borderRadius: 8,
                    border: '1.5px solid rgb(208, 208, 208)',
                    background: '#f9f6ff',
                    marginBottom: 0,
                    padding: '12px 14px',
                    transition: 'border-color 0.2s, box-shadow 0.2s',
                    outline: 'none',
                  }}
                />
                {/* Optionnel : aperçu du logo sélectionné */}
                {form.logo && (
                  <div style={{ marginTop: 8 }}>
                    <img src={URL.createObjectURL(form.logo)} alt="Aperçu logo" style={{ maxWidth: 120, maxHeight: 80, borderRadius: 4 }} />
                  </div>
                )}
              </Grid>
              <Grid item xs={12} sm={6}>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <label htmlFor="secteur-client" style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>Secteur d'activité</label>
                    <input
                      id="secteur-client"
                      name="secteurActivite"
                      type="text"
                      value={form.secteurActivite}
                      onChange={handleChange}
                      required
                      placeholder="Secteur d'activité..."
                      style={{
                        width: '100%',
                        fontSize: 16,
                        borderRadius: 8,
                        border: '1.5px solid rgb(208, 208, 208)',
                        background: '#f9f6ff',
                        marginBottom: 0,
                        padding: '12px 14px',
                        transition: 'border-color 0.2s, box-shadow 0.2s',
                        outline: 'none',
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <label htmlFor="mdp-client" style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>Mot de passe</label>
                    <input
                      id="mdp-client"
                      name="mdp"
                      type="password"
                      value={form.mdp}
                      onChange={handleChange}
                      required
                      placeholder="Mot de passe..."
                      style={{
                        width: '100%',
                        fontSize: 16,
                        borderRadius: 8,
                        border: '1.5px solid rgb(208, 208, 208)',
                        background: '#f9f6ff',
                        marginBottom: 0,
                        padding: '12px 14px',
                        transition: 'border-color 0.2s, box-shadow 0.2s',
                        outline: 'none',
                      }}
                    />
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={12} sx={{ textAlign: 'center', mt: 2 }}>
              <Button type="submit" variant="contained" color="primary" disabled={loading}
                startIcon={<AddIcon />}
                sx={{ px: 5, fontWeight: 600, fontSize: 16, borderRadius: 1 }}>
                {loading ? 'Ajout...' : 'Ajouter le client'}
              </Button>
            </Grid>
            <Grid item xs={12} sx={{ textAlign: 'center', mt: 1 }}>
              <Button variant="text" color="primary" onClick={() => navigate('/clients')} sx={{ padding:2.5 ,fontWeight: 500,marginTop:1 ,height: 30, border:'1px solid #0a2342','&:hover': { backgroundColor: 'rgba(93, 113, 138, 0.17)' }}}>
                Annuler
              </Button>
            </Grid>
          </Grid>
        </form>
        <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar({ ...snackbar, open: false })}>
          <Alert onClose={() => setSnackbar({ ...snackbar, open: false })} severity={snackbar.severity} sx={{ width: '100%' }}>
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Paper>
    </Container>
  );
} 