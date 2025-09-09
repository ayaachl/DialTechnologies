import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Typography, Button } from '@mui/material';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';

export default function RecompenseAttention() {
  const { id } = useParams();
  const navigate = useNavigate();
  const handleConfirm = () => {
    fetch(`http://localhost:8000/api/recompenses/${id}`, { method: 'DELETE' })
      .then(res => {
        if (res.ok) {
          navigate('/recompenses/supprime');
        }
      });
  };
  return (
    <Box sx={{ width: '100%', minHeight: '70vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', px: 2 }}>
      <Box sx={{ bgcolor: '#ffebee', border: '1.5px solid rgb(255, 0, 38)', borderRadius: 3, p: 4, maxWidth: 420, textAlign: 'center', boxShadow: '0 2px 12px 0 rgba(60,72,88,0.07)' }}>
        <WarningAmberIcon sx={{ color: ' rgb(255, 0, 38)', fontSize: 55, mb: 0 }} />
        <Typography variant="h5" sx={{ color: 'rgb(0, 0, 0)', fontWeight: 700, mb: 2 }}>Attention&nbsp;!</Typography>
        <Typography variant="body1" sx={{ color: 'rgb(0, 0, 0)', mb: 3 }}>
          Vous êtes sur le point de supprimer définitivement cette récompense.<br/>Cette action est irréversible.
        </Typography>
        <Button onClick={handleConfirm} variant="contained" color="error" sx={{ fontWeight: 600, borderRadius: 1, px: 3, mr: 2 }}>
          Confirmer la suppression
        </Button>
        <Button onClick={() => navigate(-1)} variant="outlined" color="primary" sx={{ fontWeight: 600, borderRadius: 1, px: 4,marginTop:2 }}>
          Annuler
        </Button>
      </Box>
    </Box>
  );
} 