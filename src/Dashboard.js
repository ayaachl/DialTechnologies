import React, { useEffect, useState } from 'react';
import { Card, CardContent, Typography, Grid, Box, Paper } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import AssignmentIcon from '@mui/icons-material/Assignment';
import PersonIcon from '@mui/icons-material/Person';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';

export default function Dashboard() {
  const [stats, setStats] = useState({ totalProjets: 0, totalClients: 0, totalCollaborateurs: 0, totalRecompenses: 0, collaborateursParProjet: [] });

  useEffect(() => {
    fetch('http://localhost:8000/api/stats')
      .then(res => res.json())
      .then(data => setStats(data));
  }, []);

  return (
    <Box sx={{ mt: 2 }}>
      <Grid container spacing={3}>
        <Grid item>
          <Card sx={{ height: 130, color: '#0a2342', boxShadow: 3, background: '#e3f6ff !important', width: 225 }}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h6" gutterBottom>Projets</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: 'center' }}>
                <AssignmentIcon fontSize="large" />
                <Typography variant="h4">{stats.totalProjets}</Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item>
          <Card sx={{ height: 130, color: '#0a2342', boxShadow: 3, background: '#fffde7 !important', width: 225 }}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h6" gutterBottom>Clients</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: 'center' }}>
                <PersonIcon fontSize="large" />
                <Typography variant="h4">{stats.totalClients}</Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item>
          <Card sx={{ height: 130, color: '#0a2342', boxShadow: 3, background: '#ffe0ef !important', width: 225 }}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h6" gutterBottom>Collaborateurs</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: 'center' }}>
                <PeopleAltIcon fontSize="large" />
                <Typography variant="h4">{stats.totalCollaborateurs}</Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item>
          <Card sx={{ height: 130, color: '#0a2342', boxShadow: 3, background: '#ffe5b3 !important', width: 225 }}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h6" gutterBottom>Récompenses</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: 'center' }}>
                <EmojiEventsIcon fontSize="large" />
                <Typography variant="h4">{stats.totalRecompenses}</Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} display="flex" justifyContent="center">
          <Paper sx={{ p: 2, height: 250, background: '#e6f9ed !important', width: 1000, maxWidth: 3000 }}>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="subtitle1" gutterBottom>Collaborateurs par projet</Typography>
            </Box>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={stats.collaborateursParProjet} margin={{ top: 10, right: 10, left: 0, bottom: 0 }} barCategoryGap="5%">
                <CartesianGrid strokeDasharray="3 1" />
                <XAxis dataKey="nom" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="nbCollaborateurs" fill="#26a69a" radius={[4, 4, 0, 0]} barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}