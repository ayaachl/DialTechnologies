import React, { useEffect, useState, useMemo } from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography, Stack, TextField, TablePagination, Button } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import AssignmentIcon from '@mui/icons-material/Assignment';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import IconButton from '@mui/material/IconButton';

export default function Demande() {
  const [demandes, setDemandes] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [recherche, setRecherche] = useState('');
  const [tri, setTri] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // Dans le composant Demande, ajoute un état pour suivre les demandes acceptées
  const [actions, setActions] = useState({}); // { [demandeId]: 'accepter' | 'refuser' }

  useEffect(() => {
    fetch('http://localhost:8000/api/demande-contact')
      .then(res => {
        if (!res.ok) throw new Error('Erreur lors du chargement des demandes');
        return res.json();
      })
      .then(data => {
        setDemandes(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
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

  // Liste unique des emails pour le filtre
  const emails = useMemo(() => {
    const all = demandes.map(d => d.email).filter(Boolean);
    return Array.from(new Set(all));
  }, [demandes]);

  // Recherche et filtrage
  let demandesAffichees = demandes.filter(dem => {
    const r = recherche.toLowerCase();
    return (
      (dem.nomRaisonSociale && dem.nomRaisonSociale.toLowerCase().includes(r)) ||
      (dem.email && dem.email.toLowerCase().includes(r)) ||
      (dem.objet && dem.objet.toLowerCase().includes(r)) ||
      (dem.message && dem.message.toLowerCase().includes(r))
    );
  });
  // Tri
  if (tri === 'nomAZ') {
    demandesAffichees = [...demandesAffichees].sort((a, b) => (a.nomRaisonSociale || '').localeCompare(b.nomRaisonSociale || '', 'fr', { sensitivity: 'base' }));
  } else if (tri === 'dateDesc') {
    demandesAffichees = [...demandesAffichees].sort((a, b) => (b.dateEnvoi || '').localeCompare(a.dateEnvoi || '', 'fr', { sensitivity: 'base' }));
  }

  // Fonction pour accepter une demande
  const handleAccepter = async (demandeId) => {
    setActions(a => ({ ...a, [demandeId]: 'accepter' }));
    await fetch('http://localhost:8000/api/demande-action', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ demandeContactId: demandeId, statut: 'accepter' })
    });
    await fetch(`http://localhost:8000/api/demande-contact/${demandeId}`, {
      method: 'DELETE'
    });
    setDemandes(ds => ds.filter(d => d.id !== demandeId));
  };

  // Dans le composant Demande, ajoute la fonction pour refuser une demande
  const handleRefuser = async (demandeId) => {
    setActions(a => ({ ...a, [demandeId]: 'refuser' }));
    await fetch('http://localhost:8000/api/demande-action', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ demandeContactId: demandeId, statut: 'refuser' })
    });
    await fetch(`http://localhost:8000/api/demande-contact/${demandeId}`, {
      method: 'DELETE'
    });
    setDemandes(ds => ds.filter(d => d.id !== demandeId));
  };

  return (
    <>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="center" justifyContent="flex-start" sx={{ mb: 2 }}>
        <Stack direction="row" spacing={2} alignItems="center">
          <TextField
            size="small"
            variant="outlined"
            placeholder="Rechercher..."
            value={recherche}
            onChange={handleRecherche}
            sx={{ minWidth: 200, borderRadius: 3 }}
            InputProps={{
              endAdornment: (
                <SearchIcon sx={{ color: 'action.active', ml: 1 }} />
              ),
            }}
          />
        </Stack>
        <Stack direction="row" spacing={2} alignItems="center">
          <label htmlFor="tri-demande" style={{ fontSize: 14, marginLeft: 16, marginRight: 6, whiteSpace: 'nowrap' }}>Trier par</label>
          <TextField
            select
            size="small"
            variant="outlined"
            value={tri}
            onChange={e => setTri(e.target.value)}
            sx={{ minWidth: 140, borderRadius: 3, background: '#fff' }}
            SelectProps={{ native: true }}
            inputProps={{ id: 'tri-demande' }}
          >
            <option value="" disabled hidden>Sélectionnez...</option>
            <option value="nomAZ">Nom (A-Z)</option>
            <option value="dateDesc">Date (plus récent)</option>
          </TextField>
        </Stack>
      </Stack>
      <TableContainer sx={{ background: '#fff', boxShadow: '1px 5px 26px 1px rgba(60,72,88,0.10)' }}>
        <Table>
          <TableHead>
            <TableRow sx={{ height: 36 }}>
              <TableCell sx={{ fontWeight: 700, color: '#0a2342', background: '#ffe5b3', fontSize: 16, py: 0.5 }}>Nom</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#0a2342', background: '#ffe5b3', fontSize: 16, py: 0.5 }}>Email</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#0a2342', background: '#ffe5b3', fontSize: 16, py: 0.5 }}>Objet</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#0a2342', background: '#ffe5b3', fontSize: 16, py: 0.5 }}>Message</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#0a2342', background: '#ffe5b3', fontSize: 16, py: 0.5 }}>Date</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#0a2342', background: '#ffe5b3', fontSize: 16, py: 0.5 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading && (
              <TableRow>
                <TableCell colSpan={5} align="center">Chargement...</TableCell>
              </TableRow>
            )}
            {error && (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ color: 'red' }}>{error}</TableCell>
              </TableRow>
            )}
            {!loading && !error && demandesAffichees.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center">Aucune demande trouvée.</TableCell>
              </TableRow>
            )}
            {!loading && !error && demandesAffichees.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map(dem => (
              <TableRow key={dem.id} hover sx={{ transition: '0.2s', '&:hover': { backgroundColor: '#f0f4f8', cursor: 'pointer' } }}>
                <TableCell sx={{ color: '#222', fontSize: 12 }}>{dem.nomRaisonSociale}</TableCell>
                <TableCell sx={{ color: '#222', fontSize: 12 }}>{dem.email}</TableCell>
                <TableCell sx={{ color: '#222', fontSize: 12 }}>{dem.objet}</TableCell>
                <TableCell sx={{ color: '#222', fontSize: 12, maxWidth: 200, whiteSpace: 'pre-line', wordBreak: 'break-word' }}>{dem.message}</TableCell>
                <TableCell sx={{ color: '#222', fontSize: 12 }}>{dem.dateEnvoi ? new Date(dem.dateEnvoi).toLocaleString() : ''}</TableCell>
                <TableCell>
                  <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
                    <IconButton
                      size="small"
                      sx={{
                        background: '#ffeaea',
                        color: '#c62828',
                        borderRadius: '50%',
                        p: 0.5,
                        '&:hover': { background: '#ffcfcf', color: '#b71c1c' }
                      }}
                      onClick={() => handleRefuser(dem.id)}
                      disabled={actions[dem.id] === 'refuser'}
                    >
                      <CancelIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      sx={{
                        background: '#eaffea',
                        color: '#217a3c',
                        borderRadius: '50%',
                        p: 0.5,
                        '&:hover': { background: '#cfffce', color: '#145a24' }
                      }}
                      onClick={() => handleAccepter(dem.id)}
                      disabled={actions[dem.id] === 'accepter'}
                    >
                      <CheckCircleIcon fontSize="small" />
                    </IconButton>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={demandesAffichees.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          labelRowsPerPage="Demandes par page"
          sx={{ '.MuiTablePagination-toolbar': { minHeight: 36, height: 36, py: 0 }, '.MuiTablePagination-selectLabel, .MuiTablePagination-displayedRows': { py: 0, my: 0 } }}
          labelDisplayedRows={({ from, to, count }) => `${from}–${to} sur ${count !== -1 ? count : `plus de ${to}`}`}
        />
      </TableContainer>
    </>
  );
} 