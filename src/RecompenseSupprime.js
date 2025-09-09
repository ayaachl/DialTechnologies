import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Button } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

export default function RecompenseSupprime() {
  const navigate = useNavigate();
  return (
    <Box sx={{ width: '100%', minHeight: '70vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', px: 2 }}>
      <Box sx={{ bgcolor: '#e8f5e9', border: '1.5px solid #43a047', borderRadius: 3, p: 4, maxWidth: 420, textAlign: 'center', boxShadow: '0 2px 12px 0 rgba(60,72,88,0.07)' }}>
        <CheckCircleIcon sx={{ color: '#43a047', fontSize: 48, mb: 2 }} />
        <Typography variant="h6" sx={{ color: '#rgb(0, 0, 0)', fontWeight: 700, mb: 2 }}>Récompense supprimée</Typography>
        <Typography variant="body1" sx={{ color: '#rgb(0, 0, 0)', mb: 3 }}>
          La récompense a été supprimée avec succès.
        </Typography>
        <Button onClick={() => navigate('/recompenses')} variant="contained" color="primary" sx={{ fontWeight: 600, borderRadius: 1, px: 2 }}>
          Retour à la liste des récompenses
        </Button>
      </Box>
    </Box>
  );
} 