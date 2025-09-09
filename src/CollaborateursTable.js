import React, { useEffect, useState, useMemo } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TablePagination,
  Typography,
  Stack,
  Button,
  TextField,
  MenuItem,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import { useNavigate } from "react-router-dom";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";

export default function CollaborateursTable() {
  const [collaborateurs, setCollaborateurs] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [recherche, setRecherche] = useState("");
  const [filtreProjet, setFiltreProjet] = useState("");
  const [filtrePoste, setFiltrePoste] = useState("");
  const [triNom, setTriNom] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:8000/api/collaborateurs")
      .then((res) => res.json())
      .then((data) => setCollaborateurs(data));
  }, []);

  // Liste unique des projets pour le select
  const projets = useMemo(() => {
    const allProjets = collaborateurs
      .map((c) => c.projet && c.projet.nom)
      .filter(Boolean);
    return Array.from(new Set(allProjets));
  }, [collaborateurs]);

  // Liste unique des postes pour le select
  const postes = useMemo(() => {
    const allPostes = collaborateurs.map((c) => c.poste).filter(Boolean);
    return Array.from(new Set(allPostes));
  }, [collaborateurs]);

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

  // Filtrage et recherche
  let collaborateursAffiches = collaborateurs.filter((col) => {
    const r = recherche.toLowerCase();
    return (
      (col.nom && col.nom.toLowerCase().includes(r)) ||
      (col.email && col.email.toLowerCase().includes(r)) ||
      (col.poste && col.poste.toLowerCase().includes(r)) ||
      (col.projet &&
        col.projet.nom &&
        col.projet.nom.toLowerCase().includes(r)) ||
      (col.adresse && col.adresse.toLowerCase().includes(r)) ||
      (col.telephone && col.telephone.toLowerCase().includes(r))
    );
  });

  if (filtreProjet) {
    collaborateursAffiches = collaborateursAffiches.filter(
      (col) => col.projet && col.projet.nom === filtreProjet
    );
  }
  if (filtrePoste) {
    collaborateursAffiches = collaborateursAffiches.filter(
      (col) => col.poste === filtrePoste
    );
  }
  if (triNom === "nomAZ") {
    collaborateursAffiches = [...collaborateursAffiches].sort((a, b) =>
      (a.nom || "").localeCompare(b.nom || "", "fr", { sensitivity: "base" })
    );
  }

  return (
    <>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={1}
        alignItems="center"
        justifyContent="flex-start"
        sx={{ mb: 2 }}
      >
        <Stack direction="row" spacing={2} alignItems="center">
          <Button
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
            sx={{
              px: 1.5,
              py: 0.5,
              minHeight: 28,
              fontSize: 13,
              borderRadius: 1,
              fontWeight: 500,
            }}
            onClick={() => navigate("/collaborateurs/ajout")}
          >
            Ajouter collaborateurs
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
                <SearchIcon sx={{ color: "action.active", ml: 1 }} />
              ),
            }}
          />
        </Stack>
        <Stack direction="row" spacing={2} alignItems="center">
          <Stack direction="row" spacing={2} alignItems="center">
            <label
              htmlFor="filtre-poste"
              style={{ fontSize: 14, marginRight: 6, whiteSpace: "nowrap" }}
            >
              Filter par Poste:
            </label>
            <TextField
              select
              size="small"
              variant="outlined"
              value={filtrePoste}
              onChange={(e) => setFiltrePoste(e.target.value)}
              sx={{ minWidth: 120, borderRadius: 3, background: "#fff" }}
              SelectProps={{ native: true }}
              inputProps={{ id: "filtre-poste" }}
            >
              <option value="" disabled hidden>
                Sélectionnez...
              </option>
              {postes.map((poste) => (
                <option key={poste} value={poste}>
                  {poste}
                </option>
              ))}
            </TextField>
          </Stack>
          <Stack direction="row" spacing={2} alignItems="center">
            <label
              htmlFor="tri-nom"
              style={{ fontSize: 14, marginRight: 6, whiteSpace: "nowrap" }}
            >
              Trier:
            </label>
            <TextField
              select
              size="small"
              variant="outlined"
              value={triNom}
              onChange={(e) => setTriNom(e.target.value)}
              sx={{ minWidth: 100, borderRadius: 3, background: "#fff" }}
              SelectProps={{ native: true }}
              inputProps={{ id: "tri-nom" }}
            >
              <option value="" disabled hidden>
                Sélectionnez...
              </option>
              <option value="nomAZ">Nom (A-Z)</option>
            </TextField>
          </Stack>
        </Stack>
      </Stack>
      <TableContainer
        component={Paper}
        sx={{
          background: "#fff",
          boxShadow: "1px 5px 26px 1px rgba(60,72,88,0.10)",
        }}
      >
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell
                sx={{
                  fontWeight: 700,
                  color: "#0a2342",
                  background: "#ffe0ef",
                  fontSize: 13,
                }}
              >
                Nom
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: 700,
                  color: "#0a2342",
                  background: "#ffe0ef",
                  fontSize: 13,
                }}
              >
                Email
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: 700,
                  color: "#0a2342",
                  background: "#ffe0ef",
                  fontSize: 13,
                }}
              >
                Poste
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: 700,
                  color: "#0a2342",
                  background: "#ffe0ef",
                  fontSize: 13,
                }}
              >
                Photo
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: 700,
                  color: "#0a2342",
                  background: "#ffe0ef",
                  fontSize: 13,
                  width: 160,
                  minWidth: 160,
                  maxWidth: 160,
                }}
              >
                Date d'embauche
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: 700,
                  color: "#0a2342",
                  background: "#ffe0ef",
                  fontSize: 13,
                }}
              >
                Adresse
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: 700,
                  color: "#0a2342",
                  background: "#ffe0ef",
                  fontSize: 13,
                }}
              >
                Projet
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {collaborateursAffiches.length === 0 && (
              <TableRow>
                <TableCell colSpan={9} align="center">
                  Aucun collaborateur trouvé.
                </TableCell>
              </TableRow>
            )}
            {collaborateursAffiches
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((col) => (
                <TableRow
                  key={col.id}
                  hover
                  sx={{
                    transition: "0.2s",
                    "&:hover": { backgroundColor: "#f0f4f8" },
                    cursor: "pointer",
                  }}
                  onClick={() => navigate(`/collaborateurs/${col.id}`)}
                >
                  <TableCell sx={{ color: "#222", fontSize: 12 }}>
                    {col.nom}
                  </TableCell>
                  <TableCell sx={{ color: "#222", fontSize: 12 }}>
                    {col.email}
                  </TableCell>
                  <TableCell sx={{ color: "#222", fontSize: 12 }}>
                    {col.poste}
                  </TableCell>
                  <TableCell sx={{ color: "#222", fontSize: 12 }}>
                    {col.photo ? (
                      <img
                        src={
                          col.photo.startsWith("/")
                            ? `http://localhost:8000${col.photo}`
                            : col.photo
                        }
                        alt="photo"
                        style={{
                          maxWidth: 40,
                          maxHeight: 40,
                          borderRadius: "80%",
                        }}
                      />
                    ) : (
                      <span style={{ color: "#aaa", fontStyle: "italic" }}>
                        Aucune
                      </span>
                    )}
                  </TableCell>
                  <TableCell sx={{ color: "#222", fontSize: 12 }}>
                    {col.date_embauche
                      ? new Date(col.date_embauche).toLocaleDateString()
                      : ""}
                  </TableCell>
                  <TableCell sx={{ color: "#222", fontSize: 12 }}>
                    {col.adresse}
                  </TableCell>
                  <TableCell sx={{ color: "#222", fontSize: 12 }}>
                    {col.projet ? (
                      col.projet.nom || col.projet.id
                    ) : (
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          background: "#e53935",
                          color: "#fff",
                          borderRadius: 6,
                          padding: "2px 8px",
                          fontWeight: 600,
                          fontSize: 12,
                        }}
                      >
                        <FiberManualRecordIcon sx={{ fontSize: 13, mr: 0.5 }} />{" "}
                        Aucun
                      </span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={collaborateursAffiches.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          labelRowsPerPage="Collaborateurs par page"
          sx={{
            ".MuiTablePagination-toolbar": { minHeight: 32, height: 32, py: 0 },
            ".MuiTablePagination-selectLabel, .MuiTablePagination-displayedRows":
              { py: 0, my: 0 },
          }}
          labelDisplayedRows={({ from, to, count }) =>
            `${from}–${to} sur ${count !== -1 ? count : `plus de ${to}`}`
          }
        />
      </TableContainer>
    </>
  );
}
