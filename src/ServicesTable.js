import React, { useEffect, useState } from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, TablePagination, Stack, Button, TextField } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';
import SearchIcon from '@mui/icons-material/Search';

export default function ServicesTable() {
  const [services, setServices] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [recherche, setRecherche] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:8000/api/services')
      .then(res => res.json())
      .then(data => setServices(data));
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

  let servicesAffiches = services.filter(service => {
    const r = recherche.toLowerCase();
    return (
      (service.nom && service.nom.toLowerCase().includes(r)) ||
      (service.description && service.description.toLowerCase().includes(r))
    );
  });

  return (
    <>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="center" justifyContent="flex-start" sx={{ mb: 2 }}>
        <Button variant="contained" color="primary" startIcon={<AddIcon />} onClick={() => navigate('/services/ajout')}>
          Ajouter service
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
      <TableContainer sx={{ background: '#fff', boxShadow: '1px 5px 26px 1px rgba(60,72,88,0.10)' }} component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ height: 36 }}>
              <TableCell sx={{ fontWeight: 700, color: '#0a2342', background: '#fffbc0', fontSize: 16, py: 0.5 }}>Nom</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#0a2342', background: '#fffbc0', fontSize: 16, py: 0.5 }}>Icône</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#0a2342', background: '#fffbc0', fontSize: 16, py: 0.5 }}>Description</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {servicesAffiches.length === 0 && (
              <TableRow>
                <TableCell colSpan={3} align="center">Aucun service trouvé.</TableCell>
              </TableRow>
            )}
            {servicesAffiches.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map(service => (
              <TableRow key={service.id} hover sx={{ transition: '0.2s', '&:hover': { backgroundColor: '#f0f4f8' }, cursor: 'pointer' }}
                onClick={() => navigate(`/services/${service.id}`)}
              >
                <TableCell sx={{ color: '#222', fontSize: 12 }}>{service.nom}</TableCell>
                <TableCell sx={{ color: '#222', fontSize: 12 }}>
                  {service.icone ? (
                    <i className={service.icone} style={{ fontSize: 24 }}></i>
                  ) : (
                    <span style={{ color: '#aaa', fontStyle: 'italic' }}>Aucune</span>
                  )}
                </TableCell>
                <TableCell sx={{ color: '#222', fontSize: 12 }}>{service.description && service.description.length > 40 ? service.description.slice(0, 40) + '...' : service.description}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={servicesAffiches.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          labelRowsPerPage="Services par page"
          sx={{ '.MuiTablePagination-toolbar': { minHeight: 36, height: 36, py: 0 }, '.MuiTablePagination-selectLabel, .MuiTablePagination-displayedRows': { py: 0, my: 0 } }}
          labelDisplayedRows={({ from, to, count }) => `${from}–${to} sur ${count !== -1 ? count : `plus de ${to}`}`}
        />
      </TableContainer>
    </>
  );
} 