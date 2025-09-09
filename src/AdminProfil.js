import React, { useEffect, useState } from "react";
import { Box, Typography, Avatar, Button, Paper, Stack } from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";
import LogoutIcon from '@mui/icons-material/Logout';

export default function AdminProfil() {
  const [admin, setAdmin] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const surnom = localStorage.getItem("adminSurnom") || "";
    const email = localStorage.getItem("adminEmail") || "";
    const telephone = localStorage.getItem("adminTelephone") || "";
    const adresse = localStorage.getItem("adminAdresse") || "";
    const date_naissance = localStorage.getItem("admindate_naissance") || "";
    const mdp = localStorage.getItem("adminMdp") || "";
    setAdmin({ surnom, email, telephone, adresse, date_naissance, mdp });
  }, []);

  if (!admin) return <div>Chargement...</div>;

  const handleLogout = () => {
    localStorage.removeItem("adminSurnom");
    localStorage.removeItem("adminEmail");
    localStorage.removeItem("adminTelephone");
    localStorage.removeItem("adminAdresse");
    localStorage.removeItem("admindate_naissance");
    localStorage.removeItem("isAdmin");
    navigate("/login/admin");
  };

  return (
    <Box sx={{ maxWidth: 700, mx: "auto", mt: -1 }}>
      <Paper sx={{ p: 4, borderRadius: 2, boxShadow: 3 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 6 }}>
          <Avatar sx={{ bgcolor: "#0a2342", width: 90, height: 90, fontWeight: 700, fontSize: 32, color: '#fff', mb: 2 }}>
            {admin.surnom ? admin.surnom.slice(0,2).toUpperCase() : 'AD'}
          </Avatar>
        </Box>
        <Box mb={2}>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
            <Box>
              <Typography variant="subtitle2" color="#888" mb={0.7} fontSize={13}>Surnom</Typography>
              <Typography variant="body1" fontWeight={600} fontSize={14}>{admin.surnom}</Typography>
            </Box>
            <Box>
              <Typography variant="subtitle2" color="#888" mb={0.7} fontSize={13}>Email</Typography>
              <Typography variant="body1" fontWeight={600} fontSize={14}>{admin.email}</Typography>
            </Box>
            <Box>
              <Typography variant="subtitle2" color="#888" mb={0.7} fontSize={13}>Téléphone</Typography>
              <Typography variant="body1" fontWeight={600} fontSize={14}>{admin.telephone}</Typography>
            </Box>
            <Box>
              <Typography variant="subtitle2" color="#888" mb={0.7} fontSize={13}>Adresse</Typography>
              <Typography variant="body1" fontWeight={600} fontSize={14}>{admin.adresse}</Typography>
            </Box>
            <Box>
              <Typography variant="subtitle2" color="#888" mb={0.7} fontSize={13}>Date de naissance</Typography>
              <Typography variant="body1" fontWeight={600} fontSize={14}>{admin.date_naissance}</Typography>
            </Box>
            <Box>
              <Typography variant="subtitle2" color="#888" mb={0.7} fontSize={13}>Mot de passe</Typography>
              <Typography variant="body1" fontWeight={600} fontSize={14}>{admin.mdp ? '••••••••' : ''}</Typography>
            </Box>
          </Box>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
          <Button
            variant="contained"
            startIcon={<LogoutIcon />}
            onClick={handleLogout}
            sx={{
              bgcolor: 'rgb(255, 0, 0)',
              color: '#fff',
              fontWeight: 700,
              borderRadius: 1,
              px: 4,
              py: 1.2,
              fontSize: 16,
              boxShadow: 2,
              width: { xs: '100%', sm: 260 },
              '&:hover': { bgcolor: 'rgba(255, 0, 0, 0.67)' },
            }}
          >
            Déconnexion
          </Button>
        </Box>
      </Paper>
    </Box>
  );
} 