import React, { useEffect, useState, useMemo } from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography, Stack, TextField, TablePagination, Button } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';

export default function RecompensesTable() {
  const [recompenses, setRecompenses] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [recherche, setRecherche] = useState('');
  const [filtreOrganisme, setFiltreOrganisme] = useState('');
  const [tri, setTri] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:8000/api/recompenses')
      .then(res => res.json())
      .then(data => setRecompenses(data));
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

  // Liste unique des organismes pour le select
  const organismes = useMemo(() => {
    const all = recompenses.map(r => r.organisme).filter(Boolean);
    return Array.from(new Set(all));
  }, [recompenses]);

  // Recherche et filtrage
  let recompensesAffichees = recompenses.filter(rec => {
    const r = recherche.toLowerCase();
    return (
      (rec.titre && rec.titre.toLowerCase().includes(r)) ||
      (rec.description && rec.description.toLowerCase().includes(r)) ||
      (rec.organisme && rec.organisme.toLowerCase().includes(r))
    );
  });
  if (filtreOrganisme) {
    recompensesAffichees = recompensesAffichees.filter(rec => rec.organisme === filtreOrganisme);
  }
  // Tri
  if (tri === 'titreAZ') {
    recompensesAffichees = [...recompensesAffichees].sort((a, b) => (a.titre || '').localeCompare(b.titre || '', 'fr', { sensitivity: 'base' }));
  } else if (tri === 'anneeDesc') {
    recompensesAffichees = [...recompensesAffichees].sort((a, b) => (b.annee || '').localeCompare(a.annee || '', 'fr', { sensitivity: 'base' }));
  }

  return (
    <>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="center" justifyContent="flex-start" sx={{ mb: 2 }}>
        <Stack direction="row" spacing={2} alignItems="center">
          <Button variant="contained" color="primary" startIcon={<AddIcon />} size="small" sx={{ px: 1.5, py: 0.5, minHeight: 28, fontSize: 13, borderRadius: 1, fontWeight: 500 }} onClick={() => navigate('/recompenses/ajout')}>
            Ajouter récompense
          </Button>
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
          <Stack direction="row" spacing={2} alignItems="center">
            <label htmlFor="filtre-organisme" style={{ fontSize: 14, marginRight: 6, whiteSpace: 'nowrap' }}>Filtrer par organisme</label>
            <TextField
              select
              size="small"
              variant="outlined"
              value={filtreOrganisme}
              onChange={e => setFiltreOrganisme(e.target.value)}
              sx={{ minWidth: 180, borderRadius: 3, background: '#fff' }}
              SelectProps={{ native: true }}
              inputProps={{ id: 'filtre-organisme' }}
            >
              <option value="" disabled hidden>Sélectionnez...</option>
              {organismes.map(org => (
                <option key={org} value={org}>{org}</option>
              ))}
            </TextField>
          </Stack>
          <Stack direction="row" spacing={2} alignItems="center">
            <label htmlFor="tri-recompense" style={{ fontSize: 14, marginRight: 6, whiteSpace: 'nowrap' }}>Trier par</label>
            <TextField
              select
              size="small"
              variant="outlined"
              value={tri}
              onChange={e => setTri(e.target.value)}
              sx={{ minWidth: 140, borderRadius: 3, background: '#fff' }}
              SelectProps={{ native: true }}
              inputProps={{ id: 'tri-recompense' }}
            >
              <option value="" disabled hidden>Sélectionnez...</option>
              <option value="titreAZ">Titre (A-Z)</option>
              <option value="anneeDesc">Année (plus récent)</option>
            </TextField>
          </Stack>
        </Stack>
      </Stack>
      <TableContainer sx={{ background: '#fff', boxShadow: '1px 5px 26px 1px rgba(60,72,88,0.10)' }}>
        <Table>
          <TableHead>
            <TableRow sx={{ height: 36 }}>
              <TableCell sx={{ fontWeight: 700, color: '#0a2342', background: '#ffe5b3', fontSize: 16, py: 0.5 }}>Titre</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#0a2342', background: '#ffe5b3', fontSize: 16, py: 0.5 }}>Description</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#0a2342', background: '#ffe5b3', fontSize: 16, py: 0.5 }}>Année</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#0a2342', background: '#ffe5b3', fontSize: 16, py: 0.5 }}>Organisme</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#0a2342', background: '#ffe5b3', fontSize: 16, py: 0.5 }}>Date d'obtention</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {recompensesAffichees.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center">Aucune récompense trouvée.</TableCell>
              </TableRow>
            )}
            {recompensesAffichees.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map(rec => (
              <TableRow key={rec.id} hover sx={{ transition: '0.2s', '&:hover': { backgroundColor: '#f0f4f8', cursor: 'pointer' } }} onClick={() => navigate(`/recompenses/${rec.id}`)}>
                <TableCell sx={{ color: '#222', fontSize: 12 }}>{rec.titre}</TableCell>
                <TableCell sx={{ color: '#222', fontSize: 12 }}>{rec.description}</TableCell>
                <TableCell sx={{ color: '#222', fontSize: 12 }}>{rec.annee}</TableCell>
                <TableCell sx={{ color: '#222', fontSize: 12 }}>{rec.organisme}</TableCell>
                <TableCell sx={{ color: '#222', fontSize: 12 }}>{rec.date_obt}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={recompensesAffichees.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          labelRowsPerPage="Récompenses par page"
          sx={{ '.MuiTablePagination-toolbar': { minHeight: 36, height: 36, py: 0 }, '.MuiTablePagination-selectLabel, .MuiTablePagination-displayedRows': { py: 0, my: 0 } }}
          labelDisplayedRows={({ from, to, count }) => `${from}–${to} sur ${count !== -1 ? count : `plus de ${to}`}`}
        />
      </TableContainer>
    </>
  );
} 