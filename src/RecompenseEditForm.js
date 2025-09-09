import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Paper, Box, Typography, Grid, Button, Snackbar, Alert } from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';

export default function RecompenseEditForm() {
  const { id } = useParams();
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

  useEffect(() => {
    if (id) {
      setLoading(true);
      fetch(`http://localhost:8000/api/recompenses/${id}`)
        .then(res => res.json())
        .then(data => {
          setForm({
            titre: data.titre || '',
            description: data.description || '',
            annee: data.annee || '',
            organisme: data.organisme || '',
            date_obt: data.date_obt || '',
          });
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    fetch(`http://localhost:8000/api/recompenses/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(form)
    })
      .then(async res => {
        setLoading(false);
        if (res.ok) {
          setSnackbar({ open: true, message: 'Récompense modifiée avec succès !', severity: 'success' });
          setTimeout(() => navigate(`/recompenses/${id}`), 1200);
        } else {
          const err = await res.json();
          setSnackbar({ open: true, message: 'Erreur lors de la modification de la récompense : ' + (err.error || res.statusText), severity: 'error' });
        }
      })
      .catch(() => {
        setLoading(false);
        setSnackbar({ open: true, message: 'Erreur de connexion', severity: 'error' });
      });
  };

  return (
    <Container maxWidth='sm' sx={{ display: 'flex', flexDirection: 'column', mb: 4}}>
      <Paper elevation={3} sx={{ width: '100%', borderRadius: 0, boxShadow: '0 4px 24px 0 rgba(60,72,88,0.10)', p: { xs: 2, sm: 4 } }}>
        <Box sx={{ mb: 3, textAlign: 'center' }}>
          <Typography variant="h5" sx={{ fontWeight: 700, color: '#0a2342', letterSpacing: 1, mb: 0.5 }}>
            Modifier une récompense
          </Typography>
          <Typography variant="subtitle2" sx={{ color: '#4f5b62' }}>
            Modifiez les informations de la récompense
          </Typography>
        </Box>
        <form onSubmit={handleSubmit} autoComplete="off">
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <label htmlFor="titre-recompense" style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>Titre</label>
              <input
                id="titre-recompense"
                name="titre"
                type="text"
                value={form.titre}
                onChange={handleChange}
                required
                placeholder="Titre..."
                style={{ width: '100%', fontSize: 16, borderRadius: 8, border: '1.5px solid rgb(208, 208, 208)', background: '#f9f6ff', marginBottom: 0, padding: '12px 14px', transition: 'border-color 0.2s, box-shadow 0.2s', outline: 'none' }}
              />
            </Grid>
            <Grid item xs={12}>
              <label htmlFor="dateobt-recompense" style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>Date d'obtention</label>
              <input
                id="dateobt-recompense"
                name="date_obt"
                type="date"
                value={form.date_obt}
                onChange={handleChange}
                required
                style={{ width: '100%', fontSize: 16, borderRadius: 8, border: '1.5px solid rgb(208, 208, 208)', background: '#f9f6ff', marginBottom: 0, padding: '12px 14px', transition: 'border-color 0.2s, box-shadow 0.2s', outline: 'none' }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <label htmlFor="annee-recompense" style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>Année</label>
              <input
                id="annee-recompense"
                name="annee"
                type="text"
                value={form.annee}
                onChange={handleChange}
                required
                placeholder="Année..."
                style={{ width: '100%', fontSize: 16, borderRadius: 8, border: '1.5px solid rgb(208, 208, 208)', background: '#f9f6ff', marginBottom: 0, padding: '12px 14px', transition: 'border-color 0.2s, box-shadow 0.2s', outline: 'none' }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <label htmlFor="organisme-recompense" style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>Organisme</label>
              <input
                id="organisme-recompense"
                name="organisme"
                type="text"
                value={form.organisme}
                onChange={handleChange}
                required
                placeholder="Organisme..."
                style={{ width: '100%', fontSize: 16, borderRadius: 8, border: '1.5px solid rgb(208, 208, 208)', background: '#f9f6ff', marginBottom: 0, padding: '12px 14px', transition: 'border-color 0.2s, box-shadow 0.2s', outline: 'none' }}
              />
            </Grid>
            <Grid item xs={8} sm={9}>
              <label htmlFor="description-recompense" style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>Description</label>
              <textarea
                id="description-recompense"
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={4}
                placeholder="Décrivez la récompense..."
                style={{ width: '100%', fontSize: 16, borderRadius: 8, border: '1.5px solid rgb(208, 208, 208)', background: '#f9f6ff', marginBottom: 0, padding: '12px 14px', transition: 'border-color 0.2s, box-shadow 0.2s', outline: 'none', resize: 'vertical', fontFamily: 'inherit' }}
              />
            </Grid>
            <Grid item xs={4} sm={3} sx={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
              <Button type="submit" variant="contained" color="primary" disabled={loading} sx={{ px: 2, fontWeight: 600, fontSize: 16, borderRadius: 1, width: '100%' }} startIcon={<SaveIcon />}>
                {loading ? 'Enregistrement...' : 'Enregistrer les modifications'}
              </Button>
            </Grid>
            <Grid item xs={12} sx={{ textAlign: 'center', mt: 1 }}>
              <Button variant="text" color="primary" onClick={() => navigate(`/recompenses/${id}`)} sx={{ padding:2.5 ,fontWeight: 500,marginTop:1 ,height: 30, border:'1px solid #0a2342','&:hover': { backgroundColor: 'rgba(93, 113, 138, 0.17)' }}}>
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