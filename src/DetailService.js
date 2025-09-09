import React, { useEffect, useState } from 'react';
import { Box, Typography, Divider, Button } from '@mui/material';
import FolderOpenIcon from '@mui/icons-material/FolderOpen';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useParams, useNavigate } from 'react-router-dom';

export default function DetailService() {
  const { id } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:8000/api/services')
      .then(res => res.json())
      .then(data => {
        const found = data.find(s => s.id === parseInt(id));
        setService(found || null);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <div style={{ textAlign: 'center', marginTop: 60 }}>Chargement...</div>;
  if (!service) return <div style={{ textAlign: 'center', marginTop: 60, color: '#b71c1c', fontWeight: 600 }}>Service introuvable.</div>;

  return (
    <Box sx={{ width: '100%', minHeight: '70vh', px: { xs: 2, sm: 4, md: 8 }, py: 3, bgcolor: '#fafbfc' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 0.5 }}>
        <FolderOpenIcon sx={{ color: '#0a2342', fontSize: 30, mr: 2 }} />
        <Typography variant="h6" sx={{ color: '#0a2342', fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', mb: 0 }}>Détail du service</Typography>
      </Box>
      <Typography variant="body2" align="center" sx={{ color: '#6b7280', mb: 1 }}>
        Retrouvez ici toutes les informations détaillées concernant le service sélectionné.
      </Typography>
      <Divider sx={{ mb: 3 }} />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 4 }}>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, py: 1 }}>
            <Typography variant="subtitle2" sx={{ color: '#374151', fontWeight: 800 }}>Nom :</Typography>
            <Typography variant="caption" sx={{ color: '#111', maxWidth: 180, wordBreak: 'break-word' }}>{service.nom}</Typography>
          </Box>
          <Divider sx={{ my: 1 }} />
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, py: 1 }}>
            <Typography variant="subtitle2" sx={{ color: '#374151', fontWeight: 700 }}>Description :</Typography>
            <Typography variant="caption" sx={{ color: '#111', maxWidth: 280, wordBreak: 'break-word' }}>{service.description}</Typography>
          </Box>
        </Box>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, py: 1 }}>
            <Typography variant="subtitle2" sx={{ color: '#374151', fontWeight: 700 }}>Icône :</Typography>
            {service.icone ? (
              <i className={service.icone} style={{ fontSize: 32, color: '#0a2342', marginLeft: 8 }}></i>
            ) : (
              <span style={{ color: '#aaa', fontStyle: 'italic' }}>Aucune</span>
            )}
          </Box>
          <Divider sx={{ my: 1 }} />
          <Box sx={{ display: 'flex', justifyContent: 'flex-start', gap: 2, mt: 2, mb: 1 }}>
            <Button onClick={() => navigate(`/services/`)} variant="outlined" color="primary" sx={{ fontWeight: 600, borderRadius: 0.8 }} startIcon={<ArrowBackIcon />}>
              Retour
            </Button>
            <Button onClick={() => navigate(`/services/${id}/modifier`)} variant="contained" color="primary" sx={{ fontWeight: 600, borderRadius: 0.8 }} startIcon={<EditIcon />}>
              Modifier
            </Button>
            <Button onClick={() => navigate(`/services/${id}/attention`)} variant="contained" color="error" sx={{ fontWeight: 600, borderRadius: 0.8, ml: 1 }} startIcon={<DeleteIcon />}>
              Supprimer
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
} 