import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Typography, Divider, Button } from '@mui/material';
import FolderOpenIcon from '@mui/icons-material/FolderOpen';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

export default function RecompenseDetail() {
  const { id } = useParams();
  const [recompense, setRecompense] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:8000/api/recompenses`)
      .then(res => res.json())
      .then(data => {
        const found = data.find(r => r.id === parseInt(id));
        setRecompense(found || null);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <div style={{ textAlign: 'center', marginTop: 60 }}>Chargement...</div>;
  if (!recompense) return <div style={{ textAlign: 'center', marginTop: 60, color: '#b71c1c', fontWeight: 600 }}>Récompense introuvable.</div>;

  return (
    <Box sx={{ width: '100%', minHeight: '70vh', px: { xs: 2, sm: 4, md: 8 }, py: 3, bgcolor: '#fafbfc' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 0.5 }}>
        <FolderOpenIcon sx={{ color: '#0a2342', fontSize: 30, mr: 2 }} />
        <Typography variant="h6" sx={{ color: '#0a2342', fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', mb: 0 }}>Détail de la récompense</Typography>
      </Box>
      <Typography variant="body2" align="center" sx={{ color: '#6b7280', mb: 1 }}>
        Retrouvez ici toutes les informations détaillées concernant la récompense sélectionnée.
      </Typography>
      <Divider sx={{ mb: 3 }} />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 4 }}>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, py: 1 }}>
            <Typography variant="subtitle2" sx={{ color: '#374151', fontWeight: 800 }}>Titre :</Typography>
            <Typography variant="caption" sx={{ color: '#111', maxWidth: 180, wordBreak: 'break-word' }}>{recompense.titre}</Typography>
          </Box>
          <Divider sx={{ my: 1 }} />
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, py: 1 }}>
            <Typography variant="subtitle2" sx={{ color: '#374151', fontWeight: 700 }}>Description :</Typography>
            <Typography variant="caption" sx={{ color: '#111', maxWidth: 180, wordBreak: 'break-word' }}>{recompense.description}</Typography>
          </Box>
          <Divider sx={{ my: 1 }} />
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, py: 1 }}>
            <Typography variant="subtitle2" sx={{ color: '#374151', fontWeight: 700 }}>Année :</Typography>
            <Typography variant="caption" sx={{ color: '#111', maxWidth: 180, wordBreak: 'break-word' }}>{recompense.annee}</Typography>
          </Box>
        </Box>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, py: 1 }}>
            <Typography variant="subtitle2" sx={{ color: '#374151', fontWeight: 700 }}>Organisme :</Typography>
            <Typography variant="caption" sx={{ color: '#111', maxWidth: 180, wordBreak: 'break-word' }}>{recompense.organisme}</Typography>
          </Box>
          <Divider sx={{ my: 1 }} />
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, py: 1 }}>
            <Typography variant="subtitle2" sx={{ color: '#374151', fontWeight: 700 }}>Date d'obtention :</Typography>
            <Typography variant="caption" sx={{ color: '#111', maxWidth: 180, wordBreak: 'break-word' }}>{recompense.date_obt}</Typography>
          </Box>
          <Divider sx={{ my: 1 }} />
          <Box sx={{ display: 'flex', justifyContent: 'flex-start', gap: 2, mt: 2, mb: 1 }}>
            <Button onClick={() => navigate(-1)} variant="outlined" color="primary" sx={{ fontWeight: 600, borderRadius: 0.8 }} startIcon={<ArrowBackIcon />}>
              Retour
            </Button>
            <Button onClick={() => navigate(`/recompenses/${id}/modifier`)} variant="contained" color="primary" sx={{ fontWeight: 600, borderRadius: 0.8 }} startIcon={<EditIcon />}>
              Modifier
            </Button>
            <Button onClick={() => navigate(`/recompenses/${id}/attention`)} variant="contained" color="error" sx={{ fontWeight: 600, borderRadius: 0.8 }} startIcon={<DeleteIcon />}>
              Supprimer
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
} 