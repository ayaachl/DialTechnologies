import React, { useEffect, useState, useMemo } from 'react';
import { Card, CardContent, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, TablePagination, Avatar, Box, Stack, Button, TextField } from '@mui/material';
import GroupIcon from '@mui/icons-material/Group';
import { deepPurple } from '@mui/material/colors';
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';
import SearchIcon from '@mui/icons-material/Search';
export default function ClientsTable() {
  const [clients, setClients] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [recherche, setRecherche] = useState('');
  const [filtreSecteur, setFiltreSecteur] = useState('');
  const [triNom, setTriNom] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:8000/api/clients')
      .then(res => res.json())
      .then(data => setClients(data));
  }, []);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleRecherche = (e) => {
    setRecherche(e.target.value);
    setPage(0);
  };

  // Liste unique des secteurs d'activité pour le select
  const secteurs = useMemo(() => {
    const allSecteurs = clients.map(c => c.secteurActivite).filter(Boolean);
    return Array.from(new Set(allSecteurs));
  }, [clients]);

  let clientsAffiches = clients.filter(client => {
    const r = recherche.toLowerCase();
    return (
      (client.nom && client.nom.toLowerCase().includes(r)) ||
      (client.email && client.email.toLowerCase().includes(r)) ||
      (client.secteurActivite && client.secteurActivite.toLowerCase().includes(r)) ||
      (client.logo && client.logo.toLowerCase().includes(r)) ||
      (client.mdp && client.mdp.toLowerCase().includes(r)) ||
      (client.adresse && client.adresse.toLowerCase().includes(r)) ||
      (client.telephone && client.telephone.toLowerCase().includes(r))
    );
  });

  // Application du filtre secteur
  if (filtreSecteur) {
    clientsAffiches = clientsAffiches.filter(client => client.secteurActivite === filtreSecteur);
  }

  // Application du tri nom
  if (triNom === 'nomAZ') {
    clientsAffiches = [...clientsAffiches].sort((a, b) => (a.nom || '').localeCompare(b.nom || '', 'fr', { sensitivity: 'base' }));
  }

  return (
    <>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="center" justifyContent="flex-start" sx={{ mb: 2 }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Button variant="contained" color="primary" startIcon={<AddIcon />} onClick={() => navigate('/clients/ajout')}>
              Ajouter client
            </Button>
            <TextField
              size="small"
              variant="outlined"
              placeholder="Rechercher..."
              value={recherche}
              onChange={handleRecherche}
              sx={{ minWidth: 255, borderRadius: 3 }}
              InputProps={{
                endAdornment: (
                  <SearchIcon sx={{ color: 'action.active', ml: 1 }} />
                ),
              }}
            />
          </Stack>
          <Stack direction="row" spacing={2} alignItems="center">
            <Stack direction="row" spacing={2} alignItems="center">
              <label htmlFor="filtre-secteur" style={{ fontSize: 14, marginRight: 6, whiteSpace: 'nowrap' }}>Filtrer par</label>
              <TextField
                select
                size="small"
                variant="outlined"
                value={filtreSecteur}
                onChange={e => setFiltreSecteur(e.target.value)}
                sx={{ minWidth: 180, borderRadius: 3, background: '#fff' }}
                SelectProps={{ native: true }}
                inputProps={{ id: 'filtre-secteur' }}
              >
                <option value="" disabled hidden>Sélectionnez...</option>
                {secteurs.map(secteur => (
                  <option key={secteur} value={secteur}>{secteur}</option>
                ))}
              </TextField>
            </Stack>
            <Stack direction="row" spacing={2} alignItems="center">
              <label htmlFor="tri-nom" style={{ fontSize: 14, marginRight: 6, whiteSpace: 'nowrap' }}>Trier par</label>
              <TextField
                select
                size="small"
                variant="outlined"
                value={triNom}
                onChange={e => setTriNom(e.target.value)}
                sx={{ minWidth: 140, borderRadius: 3, background: '#fff' }}
                SelectProps={{ native: true }}
                inputProps={{ id: 'tri-nom' }}
              >
                <option value="" disabled hidden>Sélectionnez...</option>
                <option value="nomAZ">Nom (A-Z)</option>
              </TextField>
            </Stack>
          </Stack>
        </Stack>
        <TableContainer sx={{ background: '#fff', boxShadow: '1px 5px 26px 1px rgba(60,72,88,0.10)' }}>
          <Table>
            <TableHead>
              <TableRow sx={{ height: 36 }}>
                <TableCell sx={{ fontWeight: 700, color: '#0a2342', background: '#fffbc0', fontSize: 16, py: 0.5 }}>Nom</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#0a2342', background: '#fffbc0', fontSize: 16, py: 0.5 }}>Email</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#0a2342', background: '#fffbc0', fontSize: 16, py: 0.5 }}>Secteur</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#0a2342', background: '#fffbc0', fontSize: 16, py: 0.5 }}>Téléphone</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#0a2342', background: '#fffbc0', fontSize: 16, py: 0.5 }}>Adresse</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#0a2342', background: '#fffbc0', fontSize: 16, py: 0.5 }}>Logo</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {clientsAffiches.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} align="center">Aucun client trouvé.</TableCell>
                </TableRow>
              )}
              {clientsAffiches.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map(client => (
                <TableRow key={client.id} hover sx={{ transition: '0.2s', '&:hover': { backgroundColor: '#f0f4f8' }, cursor: 'pointer' }}
                  onClick={() => navigate(`/clients/${client.id}`)}
                >
                  <TableCell sx={{ color: '#222', fontSize: 12 }}>{client.nom && client.nom.length > 18 ? client.nom.slice(0, 18) : client.nom}</TableCell>
                  <TableCell sx={{ color: '#222', fontSize: 12 }}>{client.email && client.email.length > 18 ? client.email.slice(0, 18): client.email}</TableCell>
                  <TableCell sx={{ color: '#222', fontSize: 12 }}>{client.secteurActivite && client.secteurActivite.length > 18 ? client.secteurActivite.slice(0, 18) + '...' : client.secteurActivite}</TableCell>
                  <TableCell sx={{ color: '#222', fontSize: 12 }}>{client.telephone && client.telephone.length > 18 ? client.telephone.slice(0, 18): client.telephone}</TableCell>
                  <TableCell sx={{ color: '#222', fontSize: 12 }}>{client.adresse && client.adresse.length > 18 ? client.adresse.slice(0, 18) + '...' : client.adresse}</TableCell>
                  <TableCell sx={{ color: '#222', fontSize: 12 }}>
                    {client.logo ? (
                      <img
                        src={client.logo.startsWith('/') ? `http://localhost:8000${client.logo}` : client.logo}
                        alt={client.nom + ' logo'}
                        style={{ maxWidth: 48, maxHeight: 32, borderRadius: 4, background: '#f9f6ff', border: '1px solid #eee', objectFit: 'contain' }}
                      />
                    ) : (
                      <span style={{ color: '#aaa', fontStyle: 'italic' }}>Aucun</span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={clientsAffiches.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            labelRowsPerPage="Clients par page"
            sx={{ '.MuiTablePagination-toolbar': { minHeight: 36, height: 36, py: 0 }, '.MuiTablePagination-selectLabel, .MuiTablePagination-displayedRows': { py: 0, my: 0 } }}
            labelDisplayedRows={({ from, to, count }) => `${from}–${to} sur ${count !== -1 ? count : `plus de ${to}`}`}
          />
        </TableContainer>
    </>
  );
} 