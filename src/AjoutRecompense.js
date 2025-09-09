import React, { useState } from 'react';
import { Container, Paper, Box, Typography, Grid, Button, Snackbar, Alert, TextField } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';

export default function AjoutRecompense() {
  const [form, setForm] = useState({
    titre: '',
    description: '',
    annee: '',
    organisme: '',
    date_obt: '',
  });
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    const data = new FormData();
    data.append('titre', form.titre);
    data.append('description', form.description);
    data.append('annee', form.annee);
    data.append('organisme', form.organisme);
    data.append('date_obt', form.date_obt);
    fetch('http://localhost:8000/api/recompenses', {
      method: 'POST',
      body: data
    })
      .then(async res => {
        setLoading(false);
        if (res.ok) {
          setForm({ titre: '', description: '', annee: '', organisme: '', date_obt: '' });
          setSnackbar({ open: true, message: 'Récompense ajoutée avec succès !', severity: 'success' });
          setTimeout(() => navigate('/recompenses'), 1200);
        } else {
          const err = await res.json();
          setSnackbar({ open: true, message: 'Erreur lors de l\'ajout : ' + (err.error || res.statusText), severity: 'error' });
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
            Ajouter une récompense
          </Typography>
          <Typography variant="subtitle2" sx={{ color: '#4f5b62' }}>
            Remplissez les informations de la récompense
          </Typography>
        </Box>
        <form onSubmit={handleSubmit} autoComplete="off">
          <Grid container spacing={3}>
            {/* Ligne 1 : Titre (8) + Année (4) */}
            <Grid item xs={8}>
              <label htmlFor="titre-recomp" style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>Titre</label>
              <input
                id="titre-recomp"
                name="titre"
                type="text"
                value={form.titre}
                onChange={handleChange}
                required
                placeholder="Titre..."
                style={{ width: '100%', fontSize: 16, borderRadius: 8, border: '1.5px solid rgb(208, 208, 208)', background: '#f9f6ff', marginBottom: 0, padding: '12px 14px', transition: 'border-color 0.2s, box-shadow 0.2s', outline: 'none' }}
              />
            </Grid>
            <Grid item xs={6}>
              <label htmlFor="organisme-recomp" style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>Organisme</label>
              <input
                id="organisme-recomp"
                name="organisme"
                type="text"
                value={form.organisme}
                onChange={handleChange}
                required
                placeholder="Organisme..."
                style={{ width: '100%', fontSize: 16, borderRadius: 8, border: '1.5px solid rgb(208, 208, 208)', background: '#f9f6ff', marginBottom: 0, padding: '12px 14px', transition: 'border-color 0.2s, box-shadow 0.2s', outline: 'none' }}
              />
            </Grid>
            {/* Ligne 2 : Description (12) */}
            <Grid item xs={12}>
              <label htmlFor="description-recomp" style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>Description</label>
              <textarea
                id="description-recomp"
                name="description"
                value={form.description}
                onChange={handleChange}
                required
                placeholder="Description..."
                rows={3}
                style={{ width: 478, fontSize: 16, borderRadius: 8, border: '1.5px solid rgb(208, 208, 208)', background: '#f9f6ff', marginBottom: 0, padding: '12px 14px', transition: 'border-color 0.2s, box-shadow 0.2s', outline: 'none', resize: 'vertical', fontFamily: 'inherit' }}
              />
            </Grid> 
            {/* Ligne 3 : Organisme (6) + Date d'obtention (6) */}
            <Grid item xs={4}>
              <label htmlFor="annee-recomp" style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>Année</label>
              <input
                id="annee-recomp"
                name="annee"
                type="number"
                min="1900"
                max={new Date().getFullYear()}
                value={form.annee}
                onChange={handleChange}
                required
                placeholder="Année..."
                style={{ width: 235, fontSize: 16, borderRadius: 8, border: '1.5px solid rgb(208, 208, 208)', background: '#f9f6ff', marginBottom: 0, padding: '12px 14px', transition: 'border-color 0.2s, box-shadow 0.2s', outline: 'none' }}
              />
            </Grid>
            <Grid item xs={6}>
              <label htmlFor="date-obt-recomp" style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>Date d'obtention</label>
              <input
                id="date-obt-recomp"
                name="date_obt"
                type="date"
                value={form.date_obt}
                onChange={handleChange}
                required
                style={{ width: 220, fontSize: 16, borderRadius: 8, border: '1.5px solid rgb(208, 208, 208)', background: '#f9f6ff', marginBottom: 0, padding: '12px 14px', transition: 'border-color 0.2s, box-shadow 0.2s', outline: 'none' }}
              />
            </Grid>
            <Grid item xs={12} sx={{ textAlign: 'center', mt: 2 }}>
              <Button type="submit" variant="contained" color="primary" disabled={loading}
                startIcon={<AddIcon />}
                sx={{ px: 5, fontWeight: 600, fontSize: 16, borderRadius: 1 }}>
                {loading ? 'Ajout...' : 'Ajouter collaborateurs'}
              </Button>
            </Grid>
            <Grid item xs={12} sx={{ textAlign: 'center', mt: 1 }}>
              <Button variant="text" color="primary" onClick={() => navigate('/recompenses')} sx={{ padding:2.5 ,fontWeight: 500,marginTop:1 ,height: 30, border:'1px solid #0a2342','&:hover': { backgroundColor: 'rgba(93, 113, 138, 0.17)' }}}>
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
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={() => setSnackbar({ ...snackbar, open: false })} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
} 