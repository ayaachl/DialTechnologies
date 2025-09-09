import React, { useEffect, useState } from "react";
import {
  CssBaseline,
  Button,
  Typography,
  Container,
  Box,
  AppBar,
  Toolbar,
  // ...imports uniquement, JSX retiré...
  createTheme,
  ThemeProvider,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  IconButton,
  useTheme,
  useMediaQuery,
  Snackbar,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TablePagination,
  Avatar,
  Badge,
  Stack,
  TextField,
  Menu,
  MenuItem,
  InputLabel,
  FormControl,
  Grid,
  Select,
  RadioGroup,
  FormControlLabel,
  Radio,
  ListSubheader,
  Collapse,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import BusinessIcon from "@mui/icons-material/Business";
import AssignmentIcon from "@mui/icons-material/Assignment";
import HomeIcon from "@mui/icons-material/Home";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import MenuIcon from "@mui/icons-material/Menu";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import FilterListIcon from "@mui/icons-material/FilterList";
import SearchIcon from "@mui/icons-material/Search";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import FolderOpenIcon from "@mui/icons-material/FolderOpen";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { deepPurple, blueGrey, teal } from "@mui/material/colors";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useNavigate,
  useParams,
  useLocation,
} from "react-router-dom";
import Dashboard from "./Dashboard";
import ClientsTable from "./ClientsTable";
import ClientsProjet from "./ClientsProjet";
import AjoutClient from "./AjoutClient";
import UserPage from "./UserPage";
import UserArticleDetailPage from "./UserArticleDetailPage";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import CollaborateursTable from "./CollaborateursTable";
import AjoutCollaborateur from "./AjoutCollaborateur";
import PersonIcon from "@mui/icons-material/Person";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
// Fonction pour gérer le clic sur le surnom admin
// (déjà importé en haut du fichier)

// Ces hooks et fonctions doivent être dans le composant principal App
import RecompensesTable from "./RecompensesTable";
import AjoutRecompense from "./AjoutRecompense";
import SaveIcon from "@mui/icons-material/Save";
import RecompenseDetail from "./RecompenseDetail";
import RecompenseAttention from "./RecompenseAttention";
import RecompenseSupprime from "./RecompenseSupprime";
import RecompenseEditForm from "./RecompenseEditForm";
import BuildIcon from "@mui/icons-material/Build";
import ServicesTable from "./ServicesTable";
import AjoutService from "./AjoutService";
import FormEditService from "./FormEditService";
import DetailService from "./DetailService";
import ServiceAttention from "./ServiceAttention";
import ServiceSupprime from "./ServiceSupprime";
import PaletteIcon from "@mui/icons-material/Palette";
import PageAcceuil from "./PageAcceuil";
import LoginPage from "./LoginPage";
import AdminProfil from "./AdminProfil";
import Demande from "./Demande";
import DemandesAcceptees from "./DemandesAcceptees";
import DemandesRefusees from "./DemandesRefusees";
import BlogPage from "./BlogPage";
import ArticlesPage from "./ArticlesPage";
import CreateArticlePage from "./CreateArticlePage";
import ArticleDetailPage from "./ArticleDetailPage";
const drawerWidth = 220;

const theme = createTheme({
  palette: {
    primary: {
      main: "#0a2342", // bleu marine
      contrastText: "#fff",
    },
    secondary: {
      main: "#4fc3f7", // bleu ciel
      contrastText: "#fff",
    },
    background: {
      default: "transparent",
    },
    text: {
      primary: "#0a2342",
      secondary: "#4fc3f7",
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: "0 4px 24px 0 rgba(60,72,88,0.12)",
          background: "transparent",
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: "#0a2342",
        },
      },
    },
  },
});

function ProjetsTable({ onAddClick }) {
  const [projets, setProjets] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [filtre, setFiltre] = useState("");
  const [tri, setTri] = useState("");
  const [recherche, setRecherche] = useState("");
  const navigate = useNavigate();

  const handleRecherche = (e) => {
    setRecherche(e.target.value);
    setPage(0);
  };
  const handleFiltre = (e) => {
    setFiltre(e.target.value);
    setPage(0);
  };
  const handleTri = (e) => {
    setTri(e.target.value);
    setPage(0);
  };

  useEffect(() => {
    fetch("http://localhost:8000/api/projets")
      .then((response) => response.json())
      .then((data) => setProjets(data))
      .catch(() => setProjets([]));
  }, []);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    const d = new Date(dateStr);
    return d.toLocaleDateString();
  };

  // Fonction pour normaliser (enlever les accents, mettre en minuscule)
  function normalize(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  let projetsAffiches = projets;
  if (recherche) {
    const r = recherche.toLowerCase();
    projetsAffiches = projetsAffiches.filter(
      (p) =>
        (p.nom && p.nom.toLowerCase().includes(r)) ||
        (p.titre && p.titre.toLowerCase().includes(r)) ||
        (p.description && p.description.toLowerCase().includes(r)) ||
        (p.statut && p.statut.toLowerCase().includes(r)) ||
        (p.technologies && p.technologies.toLowerCase().includes(r)) ||
        (p.client && p.client.nom && p.client.nom.toLowerCase().includes(r))
    );
  }
  if (filtre) {
    projetsAffiches = projetsAffiches.filter((p) => {
      const statutNorm = normalize(p.statut);
      if (filtre === "en_attente") {
        return !p.statut || p.statut === "" || statutNorm === "en_attente";
      }
      if (filtre === "termine") {
        return statutNorm === "termine";
      }
      if (filtre === "en_cours") {
        return (
          statutNorm === "encours" ||
          statutNorm === "en_cours" ||
          statutNorm === "en cours"
        );
      }
      return statutNorm === filtre;
    });
  }
  if (tri) {
    projetsAffiches = [...projetsAffiches].sort((a, b) => {
      if (tri === "dateDebutDesc") {
        return new Date(b.dateDebut || 0) - new Date(a.dateDebut || 0);
      }
      if (tri === "dateFinDesc") {
        return new Date(b.dateFin || 0) - new Date(a.dateFin || 0);
      }
      if (tri === "nomAZ") {
        return (a.nom || "").localeCompare(b.nom || "", "fr", {
          sensitivity: "base",
        });
      }
      return 0;
    });
  }

  return (
    <>
      {/* Menu au-dessus du tableau */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        alignItems="center"
        justifyContent="flex-end"
        sx={{ mb: 2 }}
      >
        <Stack direction="row" spacing={2} alignItems="center">
          <Button
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
            onClick={onAddClick}
          >
            Ajouter projet
          </Button>
          <TextField
            size="small"
            variant="outlined"
            placeholder="Rechercher..."
            value={recherche}
            onChange={handleRecherche}
            sx={{ minWidth: 255, background: "#fff", borderRadius: 3 }}
            InputProps={{
              endAdornment: (
                <SearchIcon sx={{ color: "action.active", ml: 1 }} />
              ),
            }}
          />
          <Stack direction="row" spacing={2} alignItems="center">
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="body2" sx={{ minWidth: 70 }}>
                Filtrer par :
              </Typography>
              <TextField
                select
                size="small"
                variant="outlined"
                value={filtre}
                onChange={handleFiltre}
                id="filtre-projets"
                sx={{ minWidth: 120, background: "#fff", borderRadius: 3 }}
                SelectProps={{ native: true }}
              >
                <option value="" disabled selected hidden>
                  Sélectionnez...
                </option>
                <option value="en_attente">En attente</option>
                <option value="termine">Terminé</option>
                <option value="en_cours">En cours</option>
              </TextField>
            </Stack>
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="body2" sx={{ minWidth: 70 }}>
                Trier par :
              </Typography>
              <TextField
                select
                size="small"
                variant="outlined"
                value={tri}
                onChange={handleTri}
                id="tri-projets"
                sx={{ minWidth: 180, background: "#fff", borderRadius: 3 }}
                SelectProps={{ native: true }}
              >
                <option value="" disabled selected hidden>
                  Sélectionnez...
                </option>
                <option value="dateDebutDesc">Date de début </option>
                <option value="dateFinDesc">Date de fin </option>
                <option value="nomAZ">Nom (A-Z)</option>
              </TextField>
            </Stack>
          </Stack>
        </Stack>
      </Stack>
      <TableContainer
        sx={{
          background: "#fff",
          boxShadow: "1px 5px 26px 1px rgba(60,72,88,0.10)",
        }}
      >
        <Table>
          <TableHead>
            <TableRow sx={{ height: 36 }}>
              <TableCell
                sx={{
                  fontWeight: 700,
                  color: "#0a2342",
                  background: "#e3f6ff",
                  fontSize: 16,
                  py: 0.5,
                }}
              >
                Nom
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: 700,
                  color: "#0a2342",
                  background: "#e3f6ff",
                  fontSize: 16,
                  py: 0.5,
                }}
              >
                Titre
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: 700,
                  color: "#0a2342",
                  background: "#e3f6ff",
                  fontSize: 16,
                  py: 0.5,
                }}
              >
                Description
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: 700,
                  color: "#0a2342",
                  background: "#e3f6ff",
                  fontSize: 16,
                  py: 0.5,
                }}
              >
                Date début
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: 700,
                  color: "#0a2342",
                  background: "#e3f6ff",
                  fontSize: 16,
                  py: 0.5,
                }}
              >
                Date fin
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: 700,
                  color: "#0a2342",
                  background: "#e3f6ff",
                  fontSize: 16,
                  py: 0.5,
                }}
              >
                Statut
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: 700,
                  color: "#0a2342",
                  background: "#e3f6ff",
                  fontSize: 16,
                  py: 0.5,
                }}
              >
                Technologies
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: 700,
                  color: "#0a2342",
                  background: "#e3f6ff",
                  fontSize: 16,
                  py: 0.5,
                }}
              >
                Client
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {projetsAffiches.length === 0 && (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  Aucun projet trouvé.
                </TableCell>
              </TableRow>
            )}
            {projetsAffiches
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((projet) => (
                <TableRow
                  key={projet.id}
                  hover
                  sx={{
                    transition: "0.2s",
                    "&:hover": { backgroundColor: "#f0f4f8" },
                  }}
                  onClick={() => navigate(`/projets/${projet.id}`)}
                  style={{ cursor: "pointer" }}
                >
                  <TableCell sx={{ color: "#222", fontSize: 12 }}>
                    {projet.nom ? (
                      projet.nom.length > 10 ? (
                        projet.nom.slice(0, 10) + "..."
                      ) : (
                        projet.nom
                      )
                    ) : (
                      <span
                        style={{
                          background: "#fff9c4",
                          color: "#a65c00",
                          borderRadius: 8,
                          padding: "2px 10px",
                          fontWeight: 500,
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 4,
                        }}
                      >
                        <WarningAmberIcon sx={{ fontSize: 18, mr: 0.5 }} /> À
                        saisir
                      </span>
                    )}
                  </TableCell>
                  <TableCell sx={{ color: "#222", fontSize: 12 }}>
                    {projet.titre ? (
                      projet.titre.length > 10 ? (
                        projet.titre.slice(0, 10) + "..."
                      ) : (
                        projet.titre
                      )
                    ) : (
                      <span
                        style={{
                          background: "#fff9c4",
                          color: "#a65c00",
                          borderRadius: 8,
                          padding: "2px 10px",
                          fontWeight: 500,
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 4,
                        }}
                      >
                        <WarningAmberIcon sx={{ fontSize: 18, mr: 0.5 }} /> À
                        saisir
                      </span>
                    )}
                  </TableCell>
                  <TableCell sx={{ color: "#222", fontSize: 12 }}>
                    {projet.description && projet.description.length > 5
                      ? projet.description.slice(0, 8) + "..."
                      : projet.description}
                  </TableCell>
                  <TableCell sx={{ color: "#222", fontSize: 12 }}>
                    {projet.dateDebut ? (
                      formatDate(projet.dateDebut)
                    ) : (
                      <span
                        style={{
                          background: "#fff9c4",
                          color: "#a65c00",
                          borderRadius: 8,
                          padding: "2px 10px",
                          fontWeight: 500,
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 4,
                        }}
                      >
                        <WarningAmberIcon sx={{ fontSize: 18, mr: 0.5 }} /> À
                        saisir
                      </span>
                    )}
                  </TableCell>
                  <TableCell sx={{ color: "#222", fontSize: 12 }}>
                    {projet.dateFin ? (
                      formatDate(projet.dateFin)
                    ) : (
                      <span
                        style={{
                          background: "#fff9c4",
                          color: "#a65c00",
                          borderRadius: 8,
                          padding: "2px 10px",
                          fontWeight: 500,
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 4,
                        }}
                      >
                        <WarningAmberIcon sx={{ fontSize: 18, mr: 0.5 }} /> À
                        saisir
                      </span>
                    )}
                  </TableCell>
                  <TableCell sx={{ color: "#222", fontSize: 12 }}>
                    {(() => {
                      const statutNorm = normalize(projet.statut);
                      if (statutNorm === "termine") {
                        return (
                          <span
                            style={{
                              background: "#c8e6c9",
                              color: "#256029",
                              borderRadius: 8,
                              padding: "2px 10px",
                              fontWeight: 500,
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 4,
                            }}
                          >
                            <CheckCircleIcon
                              sx={{ fontSize: 18, color: "#388e3c", mr: 0.5 }}
                            />{" "}
                            Terminé
                          </span>
                        );
                      }
                      if (
                        statutNorm === "encours" ||
                        statutNorm === "en_cours" ||
                        statutNorm === "en cours"
                      ) {
                        return (
                          <span
                            style={{
                              background: "#bbdefb",
                              color: "#0d47a1",
                              borderRadius: 8,
                              padding: "2px 10px",
                              fontWeight: 500,
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 4,
                            }}
                          >
                            <AutorenewIcon
                              sx={{ fontSize: 18, color: "#1976d2", mr: 0.5 }}
                            />{" "}
                            En cours
                          </span>
                        );
                      }
                      if (projet.statut) {
                        return projet.statut;
                      }
                      return (
                        <span
                          style={{
                            background: "#ffe0b2",
                            color: "#a65c00",
                            borderRadius: 8,
                            padding: "2px 10px",
                            fontWeight: 500,
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 4,
                          }}
                        >
                          <FiberManualRecordIcon
                            sx={{ fontSize: 14, color: "#ff9800", mr: 0.5 }}
                          />{" "}
                          En attente
                        </span>
                      );
                    })()}
                  </TableCell>
                  <TableCell sx={{ color: "#222", fontSize: 12 }}>
                    {projet.technologies ? (
                      projet.technologies.length > 10 ? (
                        projet.technologies.slice(0, 10) + "..."
                      ) : (
                        projet.technologies
                      )
                    ) : (
                      <span
                        style={{
                          background: "#fff9c4",
                          color: "#a65c00",
                          borderRadius: 8,
                          padding: "2px 10px",
                          fontWeight: 500,
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 4,
                        }}
                      >
                        <WarningAmberIcon sx={{ fontSize: 18, mr: 0.5 }} /> À
                        saisir
                      </span>
                    )}
                  </TableCell>
                  <TableCell sx={{ color: "#222", fontSize: 12 }}>
                    {projet.client && projet.client.nom ? (
                      projet.client.nom.length > 10 ? (
                        projet.client.nom.slice(0, 10) + "..."
                      ) : (
                        projet.client.nom
                      )
                    ) : (
                      <span
                        style={{
                          background: "#fff9c4",
                          color: "#a65c00",
                          borderRadius: 8,
                          padding: "2px 10px",
                          fontWeight: 500,
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 4,
                        }}
                      >
                        <WarningAmberIcon sx={{ fontSize: 18, mr: 0.5 }} /> À
                        saisir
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
          count={projetsAffiches.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          labelRowsPerPage="Projets par page"
          sx={{
            ".MuiTablePagination-toolbar": { minHeight: 36, height: 36, py: 0 },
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

function ProjetForm() {
  const { id } = useParams();
  const [form, setForm] = useState({
    nom: "",
    titre: "",
    description: "",
    dateDebut: "",
    dateFin: "",
    clientId: "",
    statut: "",
    statutTermine: "non",
    technologies: "",
  });
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const navigate = useNavigate();

  // Charger la liste des clients
  useEffect(() => {
    fetch("http://localhost:8000/api/clients")
      .then((response) => response.json())
      .then((data) => setClients(data))
      .catch(() => setClients([]));
  }, []);

  // Charger les données du projet si on est en mode édition
  useEffect(() => {
    if (id) {
      setLoading(true);
      fetch(`http://localhost:8000/api/projets/${id}`)
        .then((res) => res.json())
        .then((data) => {
          setForm({
            nom: data.nom || "",
            titre: data.titre || "",
            description: data.description || "",
            dateDebut: data.dateDebut || "",
            dateFin: data.dateFin || "",
            clientId: data.client ? data.client.id : "",
            statut: data.statut || "",
            statutTermine: data.statut === "Terminé" ? "oui" : "non",
            technologies: data.technologies || "",
          });
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    const method = id ? "PUT" : "POST";
    const url = id
      ? `http://localhost:8000/api/projets/${id}`
      : "http://localhost:8000/api/projets";
    fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        nom: form.nom,
        titre: form.titre,
        description: form.description,
        dateDebut: form.dateDebut,
        dateFin: form.dateFin,
        statut: form.statut,
        technologies: form.technologies,
        clientId: form.clientId,
        statutTermine: form.statutTermine === "oui",
      }),
    })
      .then(async (res) => {
        setLoading(false);
        if (res.ok) {
          setSnackbar({
            open: true,
            message: id
              ? "Projet modifié avec succès !"
              : "Projet ajouté avec succès !",
            severity: "success",
          });
          setTimeout(() => navigate("/projets"), 1200);
        } else {
          const err = await res.json();
          setSnackbar({
            open: true,
            message:
              "Erreur lors de la sauvegarde du projet : " +
              (err.error || res.statusText),
            severity: "error",
          });
        }
      })
      .catch(() => {
        setLoading(false);
        setSnackbar({
          open: true,
          message: "Erreur de connexion",
          severity: "error",
        });
      });
  };

  return (
    <Container
      maxWidth="sm"
      sx={{ display: "flex", flexDirection: "column", mb: 4 }}
    >
      <Paper
        elevation={3}
        sx={{
          width: "100%",
          borderRadius: 0,
          boxShadow: "0 4px 24px 0 rgba(60,72,88,0.10)",
          p: { xs: 2, sm: 4 },
        }}
      >
        <Box sx={{ mb: 3, textAlign: "center" }}>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              color: "#0a2342",
              letterSpacing: 1,
              mb: 0.5,
            }}
          >
            Ajouter un projet
          </Typography>
          <Typography variant="subtitle2" sx={{ color: "#4f5b62" }}>
            Remplissez les informations du projet
          </Typography>
        </Box>

        <form onSubmit={handleSubmit} autoComplete="off">
          <Grid container spacing={3}>
            {/* Première ligne : Nom et Titre */}
            <Grid item xs={12} sm={6}>
              <label
                htmlFor="nom-projet"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Nom du projet
              </label>
              <input
                id="nom-projet"
                name="nom"
                type="text"
                value={form.nom}
                onChange={handleChange}
                required
                placeholder="Nom..."
                style={{
                  width: "100%",
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <label
                htmlFor="titre-projet"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Titre
              </label>
              <input
                id="titre-projet"
                name="titre"
                type="text"
                value={form.titre}
                onChange={handleChange}
                required
                placeholder="Titre..."
                style={{
                  width: "114%",
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <label
                htmlFor="description-projet"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Description
              </label>
              <textarea
                id="description-projet"
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={5}
                placeholder="Décrivez le projet..."
                style={{
                  width: "108%",
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                  resize: "vertical",
                  fontFamily: "inherit",
                }}
              />
            </Grid>
            {/* Statut avant Date de début */}
            <Grid item xs={12} sm={6}>
              <label
                htmlFor="statut-projet"
                style={{
                  marginLeft: 17,
                  display: "block",
                  marginBottom: 6,
                  fontWeight: 500,
                }}
              >
                Statut
              </label>
              <select
                id="statut-projet"
                name="statut"
                value={form.statut || ""}
                onChange={handleChange}
                style={{
                  marginLeft: 17,
                  width: "108%",
                  marginRight: 16,
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                }}
              >
                <option value="">Sélectionner un statut</option>
                <option value="En cours">En cours</option>
                <option value="Terminé">Terminé</option>
              </select>
            </Grid>
            <Grid item xs={12}>
              <label
                htmlFor="date-debut-projet"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Date de début
              </label>
              <input
                id="date-debut-projet"
                name="dateDebut"
                type="date"
                value={form.dateDebut}
                onChange={handleChange}
                placeholder="YYYY-MM-DD"
                style={{
                  width: "116%",
                  marginRight: 30,
                  maxWidth: 300,
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                }}
              />
              <br />
            </Grid>
            <Grid item xs={12}>
              <label
                htmlFor="date-fin-projet"
                style={{
                  marginLeft: 30,
                  display: "block",
                  marginBottom: 6,
                  fontWeight: 500,
                }}
              >
                Date de fin
              </label>
              <input
                id="date-fin-projet"
                name="dateFin"
                type="date"
                value={form.dateFin}
                onChange={handleChange}
                placeholder="YYYY-MM-DD"
                style={{
                  width: "116%",
                  marginRight: 30,
                  maxWidth: 300,
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                  marginLeft: 30,
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <label
                htmlFor="technologies-projet"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Technologies
              </label>
              <input
                id="technologies-projet"
                name="technologies"
                type="text"
                value={form.technologies || ""}
                onChange={handleChange}
                placeholder="React, Symfony..."
                style={{
                  width: "100%",
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <label
                htmlFor="clientId"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Client
              </label>
              <select
                id="clientId"
                name="clientId"
                value={form.clientId}
                onChange={handleChange}
                required
                style={{
                  width: "126%",
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                }}
              >
                <option value="">Sélectionner un client</option>
                {clients.map((client) => (
                  <option key={client.id} value={client.id}>
                    {client.nom} (ID: {client.id})
                  </option>
                ))}
              </select>
            </Grid>
            <Grid
              item
              xs={12}
              sx={{ mt: 2, display: "flex", justifyContent: "center" }}
            >
              <Button
                type="submit"
                variant="contained"
                color="primary"
                sx={{ px: 5, fontWeight: 600, fontSize: 16, borderRadius: 1 }}
                disabled={loading}
                startIcon={<AddIcon />}
              >
                {loading ? "Ajout..." : "Ajouter le projet"}
              </Button>
            </Grid>
            <Grid item xs={12} sx={{ textAlign: "center", mt: 1 }}>
              <Button
                variant="text"
                color="primary"
                onClick={() => navigate("/projets")}
                sx={{
                  padding: 2.5,
                  fontWeight: 500,
                  marginTop: 1,
                  height: 30,
                  border: "1px solid #0a2342",
                  "&:hover": { backgroundColor: "rgba(93, 113, 138, 0.17)" },
                }}
              >
                Annuler
              </Button>
            </Grid>
          </Grid>
        </form>
      </Paper>
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}

function ProjetEditForm() {
  const { id } = useParams();
  const [form, setForm] = useState({
    nom: "",
    titre: "",
    description: "",
    dateDebut: "",
    dateFin: "",
    clientId: "",
    statut: "",
    statutTermine: "non",
    technologies: "",
  });
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:8000/api/clients")
      .then((response) => response.json())
      .then((data) => setClients(data))
      .catch(() => setClients([]));
  }, []);

  useEffect(() => {
    if (id) {
      setLoading(true);
      fetch(`http://localhost:8000/api/projets/${id}`)
        .then((res) => res.json())
        .then((data) => {
          setForm({
            nom: data.nom || "",
            titre: data.titre || "",
            description: data.description || "",
            dateDebut: data.dateDebut || "",
            dateFin: data.dateFin || "",
            clientId: data.client ? data.client.id : "",
            statut: data.statut || "",
            statutTermine: data.statut === "Terminé" ? "oui" : "non",
            technologies: data.technologies || "",
          });
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    fetch(`http://localhost:8000/api/projets/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        nom: form.nom,
        titre: form.titre,
        description: form.description,
        dateDebut: form.dateDebut,
        dateFin: form.dateFin,
        statut: form.statut,
        technologies: form.technologies,
        clientId: form.clientId,
        statutTermine: form.statutTermine === "oui",
      }),
    })
      .then(async (res) => {
        setLoading(false);
        if (res.ok) {
          setSnackbar({
            open: true,
            message: "Projet modifié avec succès !",
            severity: "success",
          });
          setTimeout(() => navigate("/projets"), 1200);
        } else {
          const err = await res.json();
          setSnackbar({
            open: true,
            message:
              "Erreur lors de la modification du projet : " +
              (err.error || res.statusText),
            severity: "error",
          });
        }
      })
      .catch(() => {
        setLoading(false);
        setSnackbar({
          open: true,
          message: "Erreur de connexion",
          severity: "error",
        });
      });
  };

  return (
    <Container
      maxWidth="sm"
      sx={{ display: "flex", flexDirection: "column", mb: 4 }}
    >
      <Paper
        elevation={3}
        sx={{
          width: "100%",
          borderRadius: 0,
          boxShadow: "0 4px 24px 0 rgba(60,72,88,0.10)",
          p: { xs: 2, sm: 4 },
        }}
      >
        <Box sx={{ mb: 3, textAlign: "center" }}>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              color: "#0a2342",
              letterSpacing: 1,
              mb: 0.5,
            }}
          >
            Modifier un projet
          </Typography>
          <Typography variant="subtitle2" sx={{ color: "#4f5b62" }}>
            Modifiez les informations du projet
          </Typography>
        </Box>
        <form onSubmit={handleSubmit} autoComplete="off">
          <Grid container spacing={3}>
            {/* Première ligne : Nom et Titre */}
            <Grid item xs={12} sm={6}>
              <label
                htmlFor="nom-projet"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Nom du projet
              </label>
              <input
                id="nom-projet"
                name="nom"
                type="text"
                value={form.nom}
                onChange={handleChange}
                required
                placeholder="Nom..."
                style={{
                  width: "100%",
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <label
                htmlFor="titre-projet"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Titre
              </label>
              <input
                id="titre-projet"
                name="titre"
                type="text"
                value={form.titre}
                onChange={handleChange}
                required
                placeholder="Titre..."
                style={{
                  width: "114%",
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <label
                htmlFor="description-projet"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Description
              </label>
              <textarea
                id="description-projet"
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={5}
                placeholder="Décrivez le projet..."
                style={{
                  width: "108%",
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                  resize: "vertical",
                  fontFamily: "inherit",
                }}
              />
            </Grid>
            {/* Statut avant Date de début */}
            <Grid item xs={12} sm={6}>
              <label
                htmlFor="statut-projet"
                style={{
                  marginLeft: 17,
                  display: "block",
                  marginBottom: 6,
                  fontWeight: 500,
                }}
              >
                Statut
              </label>
              <select
                id="statut-projet"
                name="statut"
                value={form.statut || ""}
                onChange={handleChange}
                style={{
                  marginLeft: 17,
                  width: "108%",
                  marginRight: 16,
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                }}
              >
                <option value="">Sélectionner un statut</option>
                <option value="En cours">En cours</option>
                <option value="Terminé">Terminé</option>
              </select>
            </Grid>
            <Grid item xs={12}>
              <label
                htmlFor="date-debut-projet"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Date de début
              </label>
              <input
                id="date-debut-projet"
                name="dateDebut"
                type="date"
                value={form.dateDebut}
                onChange={handleChange}
                placeholder="YYYY-MM-DD"
                style={{
                  width: "116%",
                  marginRight: 30,
                  maxWidth: 300,
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                }}
              />
              <br />
            </Grid>
            <Grid item xs={12}>
              <label
                htmlFor="date-fin-projet"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Date de fin
              </label>
              <input
                id="date-fin-projet"
                name="dateFin"
                type="date"
                value={form.dateFin}
                onChange={handleChange}
                placeholder="YYYY-MM-DD"
                style={{
                  width: "116%",
                  marginRight: 30,
                  marginLeft: 30,
                  maxWidth: 300,
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <label
                htmlFor="technologies-projet"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Technologies
              </label>
              <input
                id="technologies-projet"
                name="technologies"
                type="text"
                value={form.technologies}
                onChange={handleChange}
                placeholder="Technologies..."
                style={{
                  width: "100%",
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <label
                htmlFor="client-projet"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Client
              </label>
              <select
                id="client-projet"
                name="clientId"
                value={form.clientId}
                onChange={handleChange}
                style={{
                  width: "100%",
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                }}
              >
                <option value="">Sélectionner un client</option>
                {clients.map((client) => (
                  <option key={client.id} value={client.id}>
                    {client.nom}
                  </option>
                ))}
              </select>
            </Grid>
            <Grid item xs={12} sx={{ textAlign: "center", mt: 1 }}>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                disabled={loading}
                sx={{ px: 2, fontWeight: 600, fontSize: 16, borderRadius: 1 }}
                startIcon={<SaveIcon />}
              >
                {loading
                  ? "Enregistrement..."
                  : "Enregistrer les modifications"}
              </Button>
            </Grid>{" "}
            <Button
              variant="text"
              color="primary"
              onClick={() => navigate("/projets/${id}")}
              sx={{
                padding: 2.5,
                fontWeight: 500,
                marginTop: 1,
                height: 30,
                border: "1px solid #0a2342",
                "&:hover": { backgroundColor: "rgba(93, 113, 138, 0.17)" },
              }}
            >
              Annuler
            </Button>
          </Grid>
        </form>
      </Paper>
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}

function ProjetDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [projet, setProjet] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  React.useEffect(() => {
    fetch(`http://localhost:8000/api/projets/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProjet(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);
  if (loading)
    return (
      <div style={{ textAlign: "center", marginTop: 60 }}>Chargement...</div>
    );
  if (!projet)
    return (
      <div
        style={{
          textAlign: "center",
          marginTop: 60,
          color: "#b71c1c",
          fontWeight: 600,
        }}
      >
        Projet introuvable.
      </div>
    );

  const handleDelete = () => {
    navigate(`/projets/${id}/attention`);
  };

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "70vh",
        px: { xs: 2, sm: 4, md: 8 },
        py: 3,
        bgcolor: "#fafbfc",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mb: 0.5,
        }}
      >
        <FolderOpenIcon sx={{ color: "#0a2342", fontSize: 30, mr: 2 }} />
        <Typography
          variant="h6"
          sx={{
            color: "#0a2342",
            fontWeight: 600,
            letterSpacing: 1,
            textTransform: "uppercase",
            mb: 0,
          }}
        >
          {"Détail du projet"}
        </Typography>
      </Box>
      <Typography
        variant="body2"
        align="center"
        sx={{ color: "#6b7280", mb: 1 }}
      >
        Retrouvez ici toutes les informations détaillées concernant le projet
        sélectionné.
      </Typography>
      <Divider sx={{ mb: 3 }} />
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
          gap: 4,
        }}
      >
        <Box>
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1, py: 1 }}
          >
            <Typography
              variant="subtitle2"
              sx={{ color: "#374151", fontWeight: 800 }}
            >
              Nom :
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: "#111", maxWidth: 180, wordBreak: "break-word" }}
            >
              {projet.nom}
            </Typography>
          </Box>
          <Divider sx={{ my: 1 }} />
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1, py: 1 }}
          >
            <Typography
              variant="subtitle2"
              sx={{ color: "#374151", fontWeight: 700 }}
            >
              Titre :
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: "#111", maxWidth: 180, wordBreak: "break-word" }}
            >
              {projet.titre}
            </Typography>
          </Box>
          <Divider sx={{ my: 1 }} />
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1, py: 1 }}
          >
            <Typography
              variant="subtitle2"
              sx={{ color: "#374151", fontWeight: 700 }}
            >
              Description :
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: "#333", maxWidth: 180, wordBreak: "break-word" }}
            >
              {projet.description}
            </Typography>
          </Box>
          <Divider sx={{ my: 1 }} />
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1, py: 1 }}
          >
            <Typography
              variant="subtitle2"
              sx={{ color: "#374151", fontWeight: 700 }}
            >
              Client :
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: "#111", maxWidth: 180, wordBreak: "break-word" }}
            >
              {projet.client ? projet.client.nom : "N/A"}
            </Typography>
          </Box>
          <Divider sx={{ my: 1 }} />
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1, py: 1 }}
          >
            <Typography
              variant="subtitle2"
              sx={{ color: "#374151", fontWeight: 700 }}
            >
              Technologies :
            </Typography>
            {projet.technologies ? (
              <Typography
                variant="caption"
                sx={{ color: "#111", maxWidth: 180, wordBreak: "break-word" }}
              >
                {projet.technologies}
              </Typography>
            ) : (
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  bgcolor: "#fff9c4",
                  color: "#a65c00",
                  borderRadius: 8,
                  px: 1.5,
                  py: 0.7,
                  fontWeight: 600,
                  fontSize: 12,
                  gap: 0.5,
                }}
              >
                <WarningAmberIcon sx={{ fontSize: 14, mr: 0.5 }} /> À saisir
              </Box>
            )}
          </Box>
        </Box>
        <Box>
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1, py: 1 }}
          >
            <Typography
              variant="subtitle2"
              sx={{ color: "#374151", fontWeight: 700 }}
            >
              Date début :
            </Typography>
            {projet.dateDebut ? (
              <Typography
                variant="caption"
                sx={{ color: "#111", maxWidth: 180, wordBreak: "break-word" }}
              >
                {projet.dateDebut}
              </Typography>
            ) : (
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  bgcolor: "#fff9c4",
                  color: "#a65c00",
                  borderRadius: 8,
                  px: 1.5,
                  py: 0.7,
                  fontWeight: 600,
                  fontSize: 12,
                  gap: 0.5,
                }}
              >
                <WarningAmberIcon sx={{ fontSize: 14, mr: 0.5 }} /> À saisir
              </Box>
            )}
          </Box>
          <Divider sx={{ my: 1 }} />
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1, py: 1 }}
          >
            <Typography
              variant="subtitle2"
              sx={{ color: "#374151", fontWeight: 700 }}
            >
              Date fin :
            </Typography>
            {projet.dateFin ? (
              <Typography
                variant="caption"
                sx={{ color: "#111", maxWidth: 180, wordBreak: "break-word" }}
              >
                {projet.dateFin}
              </Typography>
            ) : (
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  bgcolor: "#fff9c4",
                  color: "#a65c00",
                  borderRadius: 8,
                  px: 1.5,
                  py: 0.7,
                  fontWeight: 600,
                  fontSize: 12,
                  gap: 0.5,
                }}
              >
                <WarningAmberIcon sx={{ fontSize: 14, mr: 0.5 }} /> À saisir
              </Box>
            )}
          </Box>
          <Divider sx={{ my: 1 }} />
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1, py: 1 }}
          >
            <Typography
              variant="subtitle2"
              sx={{ color: "#374151", fontWeight: 700 }}
            >
              Statut :
            </Typography>
            {(() => {
              const statutNorm = (projet.statut || "")
                .toLowerCase()
                .normalize("NFD")
                .replace(/\p{Diacritic}/gu, "");
              if (
                !projet.statut ||
                statutNorm === "" ||
                statutNorm === "en_attente"
              ) {
                return (
                  <Box
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      bgcolor: "#ffe0b2",
                      color: "#a65c00",
                      borderRadius: 8,
                      px: 1.5,
                      py: 0.5,
                      fontWeight: 600,
                      fontSize: 12,
                      gap: 0.5,
                    }}
                  >
                    <FiberManualRecordIcon
                      sx={{ fontSize: 14, color: "#ff9800", mr: 0.5 }}
                    />{" "}
                    En attente
                  </Box>
                );
              }
              if (
                statutNorm === "encours" ||
                statutNorm === "en_cours" ||
                statutNorm === "en cours"
              ) {
                return (
                  <Box
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      bgcolor: "#bbdefb",
                      color: "#0d47a1",
                      borderRadius: 8,
                      px: 1.5,
                      py: 0.5,
                      fontWeight: 600,
                      fontSize: 12,
                      gap: 0.5,
                    }}
                  >
                    <AutorenewIcon
                      sx={{ fontSize: 16, color: "#1976d2", mr: 0.5 }}
                    />{" "}
                    En cours
                  </Box>
                );
              }
              if (statutNorm === "termine" || statutNorm === "terminé") {
                return (
                  <Box
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      bgcolor: "#c8e6c9",
                      color: "#256029",
                      borderRadius: 8,
                      px: 1.5,
                      py: 0.5,
                      fontWeight: 600,
                      fontSize: 12,
                      gap: 0.5,
                    }}
                  >
                    <CheckCircleIcon
                      sx={{ fontSize: 16, color: "#388e3c", mr: 0.5 }}
                    />{" "}
                    Terminé
                  </Box>
                );
              }
              return (
                <Typography
                  variant="caption"
                  sx={{ color: "#111", maxWidth: 180, wordBreak: "break-word" }}
                >
                  {projet.statut}
                </Typography>
              );
            })()}
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-start",
              gap: 2,
              mt: 8,
            }}
          >
            <Button
              onClick={() => navigate(-1)}
              variant="outlined"
              color="primary"
              sx={{ fontWeight: 600, borderRadius: 0.8 }}
              startIcon={<ArrowBackIcon />}
            >
              Retour
            </Button>
            <Button
              onClick={() => navigate(`/projets/${id}/modifier`)}
              variant="contained"
              color="primary"
              sx={{ fontWeight: 600, borderRadius: 0.8 }}
              startIcon={<EditIcon />}
            >
              Modifier
            </Button>
            <Button
              onClick={handleDelete}
              variant="contained"
              color="error"
              sx={{ fontWeight: 600, borderRadius: 0.8 }}
              startIcon={<DeleteIcon />}
            >
              Supprimer
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

function ProjetAttention() {
  const { id } = useParams();
  const navigate = useNavigate();
  const handleConfirm = () => {
    fetch(`http://localhost:8000/api/projets/${id}`, { method: "DELETE" }).then(
      (res) => {
        if (res.ok) {
          navigate("/projets/supprime");
        }
      }
    );
  };
  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
      }}
    >
      <Box
        sx={{
          bgcolor: "#ffebee",
          border: "1.5px solid rgb(255, 0, 38)",
          borderRadius: 3,
          p: 4,
          maxWidth: 420,
          textAlign: "center",
          boxShadow: "0 2px 12px 0 rgba(60,72,88,0.07)",
        }}
      >
        <WarningAmberIcon
          sx={{ color: " rgb(255, 0, 38)", fontSize: 55, mb: 0 }}
        />
        <Typography
          variant="h5"
          sx={{ color: "rgb(0, 0, 0)", fontWeight: 700, mb: 2 }}
        >
          Attention&nbsp;!
        </Typography>
        <Typography variant="body1" sx={{ color: "rgb(0, 0, 0)", mb: 3 }}>
          Vous êtes sur le point de supprimer définitivement ce projet.
          <br />
          Cette action est irréversible.
        </Typography>
        <Button
          onClick={handleConfirm}
          variant="contained"
          color="error"
          sx={{ fontWeight: 600, borderRadius: 1, px: 3, mr: 2 }}
        >
          Confirmer la suppression
        </Button>
        <Button
          onClick={() => navigate(-1)}
          variant="outlined"
          color="primary"
          sx={{ fontWeight: 600, borderRadius: 1, px: 4, marginTop: 2 }}
        >
          Annuler
        </Button>
      </Box>
    </Box>
  );
}

function ProjetSupprime() {
  const navigate = useNavigate();
  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
      }}
    >
      <Box
        sx={{
          bgcolor: "#e8f5e9",
          border: "1.5px solid #43a047",
          borderRadius: 3,
          p: 4,
          maxWidth: 420,
          textAlign: "center",
          boxShadow: "0 2px 12px 0 rgba(60,72,88,0.07)",
        }}
      >
        <CheckCircleIcon sx={{ color: "#43a047", fontSize: 48, mb: 2 }} />
        <Typography
          variant="h6"
          sx={{ color: "#rgb(0, 0, 0)", fontWeight: 700, mb: 2 }}
        >
          Projet supprimé
        </Typography>
        <Typography variant="body1" sx={{ color: "#rgb(0, 0, 0)", mb: 3 }}>
          Le projet a été supprimé avec succès.
        </Typography>
        <Button
          onClick={() => navigate("/projets")}
          variant="contained"
          color="primary"
          sx={{ fontWeight: 600, borderRadius: 1, px: 2 }}
        >
          Retour à la liste des projets
        </Button>
      </Box>
    </Box>
  );
}

function ClientDetail() {
  const { id } = useParams();
  const [client, setClient] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:8000/api/clients`)
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((c) => c.id === parseInt(id));
        setClient(found || null);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading)
    return (
      <div style={{ textAlign: "center", marginTop: 60 }}>Chargement...</div>
    );
  if (!client)
    return (
      <div
        style={{
          textAlign: "center",
          marginTop: 60,
          color: "#b71c1c",
          fontWeight: 600,
        }}
      >
        Client introuvable.
      </div>
    );

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "70vh",
        px: { xs: 2, sm: 4, md: 8 },
        py: 3,
        bgcolor: "#fafbfc",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mb: 0.5,
        }}
      >
        <FolderOpenIcon sx={{ color: "#0a2342", fontSize: 30, mr: 2 }} />
        <Typography
          variant="h6"
          sx={{
            color: "#0a2342",
            fontWeight: 600,
            letterSpacing: 1,
            textTransform: "uppercase",
            mb: 0,
          }}
        >
          Détail du client
        </Typography>
      </Box>
      <Typography
        variant="body2"
        align="center"
        sx={{ color: "#6b7280", mb: 1 }}
      >
        Retrouvez ici toutes les informations détaillées concernant le client
        sélectionné.
      </Typography>
      <Divider sx={{ mb: 3 }} />
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
          gap: 4,
        }}
      >
        <Box>
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1, py: 1 }}
          >
            <Typography
              variant="subtitle2"
              sx={{ color: "#374151", fontWeight: 800 }}
            >
              Nom :
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: "#111", maxWidth: 180, wordBreak: "break-word" }}
            >
              {client.nom}
            </Typography>
          </Box>
          <Divider sx={{ my: 1 }} />
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1, py: 1 }}
          >
            <Typography
              variant="subtitle2"
              sx={{ color: "#374151", fontWeight: 700 }}
            >
              Email :
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: "#111", maxWidth: 180, wordBreak: "break-word" }}
            >
              {client.email}
            </Typography>
          </Box>
          <Divider sx={{ my: 1 }} />
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1, py: 1 }}
          >
            <Typography
              variant="subtitle2"
              sx={{ color: "#374151", fontWeight: 700 }}
            >
              Secteur d'activité :
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: "#111", maxWidth: 180, wordBreak: "break-word" }}
            >
              {client.secteurActivite}
            </Typography>
          </Box>
          <Divider sx={{ my: 1 }} />
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1, py: 1 }}
          >
            <Typography
              variant="subtitle2"
              sx={{ color: "#374151", fontWeight: 700 }}
            >
              Adresse :
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: "#111", maxWidth: 180, wordBreak: "break-word" }}
            >
              {client.adresse}
            </Typography>
          </Box>
        </Box>
        <Box>
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1, py: 1 }}
          >
            <Typography
              variant="subtitle2"
              sx={{ color: "#374151", fontWeight: 700 }}
            >
              Téléphone :
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: "#111", maxWidth: 180, wordBreak: "break-word" }}
            >
              {client.telephone}
            </Typography>
          </Box>
          <Divider sx={{ my: 1 }} />
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1, py: 1 }}
          >
            <Typography
              variant="subtitle2"
              sx={{ color: "#374151", fontWeight: 700 }}
            >
              Logo :
            </Typography>
            {client.logo ? (
              <>
                <img
                  src={
                    client.logo.startsWith("/")
                      ? `http://localhost:8000${client.logo}`
                      : client.logo
                  }
                  alt={client.nom + " logo"}
                  style={{
                    maxWidth: 120,
                    maxHeight: 80,
                    borderRadius: 4,
                    background: "#f9f6ff",
                    border: "1px solid #eee",
                    objectFit: "contain",
                  }}
                />
                <a
                  href={`http://localhost:8000/download/logo/${encodeURIComponent(
                    client.logo.replace("/uploads/", "")
                  )}`}
                  download
                >
                  <Button
                    variant="outlined"
                    color="primary"
                    size="small"
                    sx={{ ml: 2, minWidth: 0, px: 1.5, py: 0.5 }}
                  >
                    Télécharger le logo
                  </Button>
                </a>
              </>
            ) : (
              <span style={{ color: "#aaa", fontStyle: "italic" }}>Aucun</span>
            )}
          </Box>
          <Divider sx={{ my: 1 }} />
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-start",
              gap: 2,
              mt: 2,
              mb: 1,
            }}
          >
            <Button
              onClick={() => navigate(-1)}
              variant="outlined"
              color="primary"
              sx={{ fontWeight: 600, borderRadius: 0.8 }}
              startIcon={<ArrowBackIcon />}
            >
              Retour
            </Button>
            <Button
              onClick={() => navigate(`/clients/${id}/modifier`)}
              variant="contained"
              color="primary"
              sx={{ fontWeight: 600, borderRadius: 0.8 }}
              startIcon={<EditIcon />}
            >
              Modifier
            </Button>
            <Button
              onClick={() => navigate(`/clients/${id}/attention`)}
              variant="contained"
              color="error"
              sx={{ fontWeight: 600, borderRadius: 0.8 }}
              startIcon={<DeleteIcon />}
            >
              Supprimer
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

function ClientAttention() {
  const { id } = useParams();
  const navigate = useNavigate();
  const handleConfirm = () => {
    fetch(`http://localhost:8000/api/clients/${id}`, { method: "DELETE" }).then(
      (res) => {
        if (res.ok) {
          navigate("/clients/supprime");
        }
      }
    );
  };
  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
      }}
    >
      <Box
        sx={{
          bgcolor: "#ffebee",
          border: "1.5px solid rgb(255, 0, 38)",
          borderRadius: 3,
          p: 4,
          maxWidth: 420,
          textAlign: "center",
          boxShadow: "0 2px 12px 0 rgba(60,72,88,0.07)",
        }}
      >
        <WarningAmberIcon
          sx={{ color: " rgb(255, 0, 38)", fontSize: 55, mb: 0 }}
        />
        <Typography
          variant="h5"
          sx={{ color: "rgb(0, 0, 0)", fontWeight: 700, mb: 2 }}
        >
          Attention&nbsp;!
        </Typography>
        <Typography variant="body1" sx={{ color: "rgb(0, 0, 0)", mb: 3 }}>
          Vous êtes sur le point de supprimer définitivement ce client.
          <br />
          Cette action est irréversible.
        </Typography>
        <Button
          onClick={handleConfirm}
          variant="contained"
          color="error"
          sx={{ fontWeight: 600, borderRadius: 1, px: 3, mr: 2 }}
        >
          Confirmer la suppression
        </Button>
        <Button
          onClick={() => navigate(-1)}
          variant="outlined"
          color="primary"
          sx={{ fontWeight: 600, borderRadius: 1, px: 4, marginTop: 2 }}
        >
          Annuler
        </Button>
      </Box>
    </Box>
  );
}
function ClientSupprime() {
  const navigate = useNavigate();
  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
      }}
    >
      <Box
        sx={{
          bgcolor: "#e8f5e9",
          border: "1.5px solid #43a047",
          borderRadius: 3,
          p: 4,
          maxWidth: 420,
          textAlign: "center",
          boxShadow: "0 2px 12px 0 rgba(60,72,88,0.07)",
        }}
      >
        <CheckCircleIcon sx={{ color: "#43a047", fontSize: 48, mb: 2 }} />
        <Typography
          variant="h6"
          sx={{ color: "#rgb(0, 0, 0)", fontWeight: 700, mb: 2 }}
        >
          Client supprimé
        </Typography>
        <Typography variant="body1" sx={{ color: "#rgb(0, 0, 0)", mb: 3 }}>
          Le client a été supprimé avec succès.
        </Typography>
        <Button
          onClick={() => navigate("/clients")}
          variant="contained"
          color="primary"
          sx={{ fontWeight: 600, borderRadius: 1, px: 2 }}
        >
          Retour à la liste des clients
        </Button>
      </Box>
    </Box>
  );
}

function CollaborateurDetail() {
  const { id } = useParams();
  const [collaborateur, setCollaborateur] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const navigate = useNavigate();

  React.useEffect(() => {
    fetch("http://localhost:8000/api/collaborateurs")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((c) => c.id === parseInt(id));
        setCollaborateur(found || null);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading)
    return (
      <div style={{ textAlign: "center", marginTop: 60 }}>Chargement...</div>
    );
  if (!collaborateur)
    return (
      <div
        style={{
          textAlign: "center",
          marginTop: 60,
          color: "#b71c1c",
          fontWeight: 600,
        }}
      >
        Collaborateur introuvable.
      </div>
    );

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "70vh",
        px: { xs: 2, sm: 4, md: 8 },
        py: 3,
        bgcolor: "#fafbfc",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mb: 0.5,
        }}
      >
        <FolderOpenIcon sx={{ color: "#0a2342", fontSize: 30, mr: 2 }} />
        <Typography
          variant="h6"
          sx={{
            color: "#0a2342",
            fontWeight: 600,
            letterSpacing: 1,
            textTransform: "uppercase",
            mb: 0,
          }}
        >
          Détail du collaborateur
        </Typography>
      </Box>
      <Typography
        variant="body2"
        align="center"
        sx={{ color: "#6b7280", mb: 1 }}
      >
        Retrouvez ici toutes les informations détaillées concernant le
        collaborateur sélectionné.
      </Typography>
      <Divider sx={{ mb: 3 }} />
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
          gap: 4,
        }}
      >
        <Box>
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1, py: 1 }}
          >
            <Typography
              variant="subtitle2"
              sx={{ color: "#374151", fontWeight: 800 }}
            >
              Nom :
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: "#111", maxWidth: 180, wordBreak: "break-word" }}
            >
              {collaborateur.nom}
            </Typography>
          </Box>
          <Divider sx={{ my: 1 }} />
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1, py: 1 }}
          >
            <Typography
              variant="subtitle2"
              sx={{ color: "#374151", fontWeight: 700 }}
            >
              Email :
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: "#111", maxWidth: 180, wordBreak: "break-word" }}
            >
              {collaborateur.email}
            </Typography>
          </Box>
          <Divider sx={{ my: 1 }} />
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1, py: 1 }}
          >
            <Typography
              variant="subtitle2"
              sx={{ color: "#374151", fontWeight: 700 }}
            >
              Poste :
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: "#111", maxWidth: 180, wordBreak: "break-word" }}
            >
              {collaborateur.poste}
            </Typography>
          </Box>
          <Divider sx={{ my: 1 }} />
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1, py: 1 }}
          >
            <Typography
              variant="subtitle2"
              sx={{ color: "#374151", fontWeight: 700 }}
            >
              Adresse :
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: "#111", maxWidth: 180, wordBreak: "break-word" }}
            >
              {collaborateur.adresse}
            </Typography>
          </Box>
          <Divider sx={{ my: 1 }} />
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1, py: 1 }}
          >
            <Typography
              variant="subtitle2"
              sx={{ color: "#374151", fontWeight: 700 }}
            >
              Date de naissance :
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: "#111", maxWidth: 180, wordBreak: "break-word" }}
            >
              {collaborateur.date_naissance
                ? new Date(collaborateur.date_naissance).toLocaleDateString()
                : ""}
            </Typography>
          </Box>
          <Divider sx={{ my: 1 }} />
        </Box>

        <Box>
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1, py: 1 }}
          >
            <Typography
              variant="subtitle2"
              sx={{ color: "#374151", fontWeight: 700 }}
            >
              Téléphone :
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: "#111", maxWidth: 180, wordBreak: "break-word" }}
            >
              {collaborateur.telephone}
            </Typography>
          </Box>
          <Divider sx={{ my: 1 }} />
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1, py: 1 }}
          >
            <Typography
              variant="subtitle2"
              sx={{ color: "#374151", fontWeight: 700 }}
            >
              Projet :
            </Typography>
            {collaborateur.projet ? (
              <Typography
                variant="caption"
                sx={{ color: "#111", maxWidth: 200, wordBreak: "break-word" }}
              >
                {collaborateur.projet.nom}
              </Typography>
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
                <FiberManualRecordIcon sx={{ fontSize: 13, mr: 0.5 }} /> Aucun
              </span>
            )}
          </Box>
          <Divider sx={{ my: 1 }} />
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1, py: 1 }}
          >
            <Typography
              variant="subtitle2"
              sx={{ color: "#374151", fontWeight: 700 }}
            >
              Date d'embauche :
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: "#111", maxWidth: 180, wordBreak: "break-word" }}
            >
              {collaborateur.date_embauche
                ? new Date(collaborateur.date_embauche).toLocaleDateString()
                : ""}
            </Typography>
          </Box>
          <Divider sx={{ my: 1 }} />
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1, py: 1 }}
          >
            <Typography
              variant="subtitle2"
              sx={{ color: "#374151", fontWeight: 700 }}
            >
              Photo :
            </Typography>
            {collaborateur.photo ? (
              <img
                src={
                  collaborateur.photo.startsWith("/")
                    ? `http://localhost:8000${collaborateur.photo}`
                    : collaborateur.photo
                }
                alt={collaborateur.nom + " photo"}
                style={{
                  maxWidth: 120,
                  maxHeight: 80,
                  borderRadius: 4,
                  background: "#f9f6ff",
                  border: "1px solid #eee",
                  objectFit: "contain",
                }}
              />
            ) : (
              <span style={{ color: "#aaa", fontStyle: "italic" }}>Aucune</span>
            )}
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-start",
              gap: 2,
              mt: 3,
              mb: 1,
            }}
          >
            <Button
              onClick={() => navigate(`/collaborateurs`)}
              variant="outlined"
              color="primary"
              sx={{ fontWeight: 600, borderRadius: 0.8 }}
              startIcon={<ArrowBackIcon />}
            >
              Retour
            </Button>
            <Button
              onClick={() => navigate(`/collaborateurs/${id}/modifier`)}
              variant="contained"
              color="primary"
              sx={{ fontWeight: 600, borderRadius: 0.8 }}
              startIcon={<EditIcon />}
            >
              Modifier
            </Button>
            <Button
              onClick={() => navigate(`/collaborateurs/${id}/attention`)}
              variant="contained"
              color="error"
              sx={{ fontWeight: 600, borderRadius: 0.8 }}
              startIcon={<DeleteIcon />}
            >
              Supprimer
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

function CollaborateurAttention() {
  const { id } = useParams();
  const navigate = useNavigate();
  const handleConfirm = () => {
    fetch(`http://localhost:8000/api/collaborateurs/${id}`, {
      method: "DELETE",
    }).then((res) => {
      if (res.ok) {
        navigate("/collaborateurs/supprime");
      }
    });
  };
  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
      }}
    >
      <Box
        sx={{
          bgcolor: "#ffebee",
          border: "1.5px solid rgb(255, 0, 38)",
          borderRadius: 3,
          p: 4,
          maxWidth: 420,
          textAlign: "center",
          boxShadow: "0 2px 12px 0 rgba(60,72,88,0.07)",
        }}
      >
        <WarningAmberIcon
          sx={{ color: " rgb(255, 0, 38)", fontSize: 55, mb: 0 }}
        />
        <Typography
          variant="h5"
          sx={{ color: "rgb(0, 0, 0)", fontWeight: 700, mb: 2 }}
        >
          Attention&nbsp;!
        </Typography>
        <Typography variant="body1" sx={{ color: "rgb(0, 0, 0)", mb: 3 }}>
          Vous êtes sur le point de supprimer définitivement ce collaborateur.
          <br />
          Cette action est irréversible.
        </Typography>
        <Button
          onClick={handleConfirm}
          variant="contained"
          color="error"
          sx={{ fontWeight: 600, borderRadius: 1, px: 3, mr: 2 }}
        >
          Confirmer la suppression
        </Button>
        <Button
          onClick={() => navigate(-1)}
          variant="outlined"
          color="primary"
          sx={{ fontWeight: 600, borderRadius: 1, px: 4, marginTop: 2 }}
        >
          Annuler
        </Button>
      </Box>
    </Box>
  );
}

function CollaborateurSupprime() {
  const navigate = useNavigate();
  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
      }}
    >
      <Box
        sx={{
          bgcolor: "#e8f5e9",
          border: "1.5px solid #43a047",
          borderRadius: 3,
          p: 4,
          maxWidth: 420,
          textAlign: "center",
          boxShadow: "0 2px 12px 0 rgba(60,72,88,0.07)",
        }}
      >
        <CheckCircleIcon sx={{ color: "#43a047", fontSize: 48, mb: 2 }} />
        <Typography
          variant="h6"
          sx={{ color: "#rgb(0, 0, 0)", fontWeight: 700, mb: 2 }}
        >
          Collaborateur supprimé
        </Typography>
        <Typography variant="body1" sx={{ color: "#rgb(0, 0, 0)", mb: 3 }}>
          Le collaborateur a été supprimé avec succès.
        </Typography>
        <Button
          onClick={() => navigate("/collaborateurs")}
          variant="contained"
          color="primary"
          sx={{ fontWeight: 600, borderRadius: 1, px: 2 }}
        >
          Retour à la liste des collaborateurs
        </Button>
      </Box>
    </Box>
  );
}

function CollaborateurEditForm() {
  const { id } = useParams();
  const [form, setForm] = React.useState({
    nom: "",
    email: "",
    poste: "",
    adresse: "",
    telephone: "",
    date_naissance: "",
    date_embauche: "",
    projetId: "",
  });
  const [projets, setProjets] = React.useState([]);
  const [collaborateur, setCollaborateur] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  const [snackbar, setSnackbar] = React.useState({
    open: false,
    message: "",
    severity: "success",
  });
  const navigate = useNavigate();

  React.useEffect(() => {
    fetch("http://localhost:8000/api/projets")
      .then((response) => response.json())
      .then((data) => setProjets(data))
      .catch(() => setProjets([]));
  }, []);

  React.useEffect(() => {
    if (id) {
      setLoading(true);
      fetch(`http://localhost:8000/api/collaborateurs`)
        .then((res) => res.json())
        .then((data) => {
          const found = data.find((c) => c.id === parseInt(id));
          setCollaborateur(found || null);
          setForm({
            nom: found?.nom || "",
            email: found?.email || "",
            poste: found?.poste || "",
            adresse: found?.adresse || "",
            telephone: found?.telephone || "",
            date_naissance: found?.date_naissance || "",
            date_embauche: found?.date_embauche || "",
            projetId: found?.projet ? found.projet.id : "",
            photo: found?.photo || "",
          });
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Si une nouvelle photo est sélectionnée, on utilise FormData
    if (form.photo && typeof form.photo !== "string") {
      const formData = new FormData();
      formData.append("nom", form.nom);
      formData.append("email", form.email);
      formData.append("poste", form.poste);
      formData.append("adresse", form.adresse);
      formData.append("telephone", form.telephone);
      formData.append("date_naissance", form.date_naissance);
      formData.append("date_embauche", form.date_embauche);
      formData.append("projetId", form.projetId || "");
      formData.append("photo", form.photo);
      fetch(`http://localhost:8000/api/collaborateurs/${id}`, {
        method: "PUT",
        body: formData,
      })
        .then(async (res) => {
          setLoading(false);
          if (res.ok) {
            setSnackbar({
              open: true,
              message: "Collaborateur modifié avec succès !",
              severity: "success",
            });
            setTimeout(() => navigate(`/collaborateurs/${id}`), 1200);
          } else {
            const err = await res.json();
            setSnackbar({
              open: true,
              message:
                "Erreur lors de la modification du collaborateur : " +
                (err.error || res.statusText),
              severity: "error",
            });
          }
        })
        .catch(() => {
          setLoading(false);
          setSnackbar({
            open: true,
            message: "Erreur de connexion",
            severity: "error",
          });
        });
    } else {
      // Sinon, on envoie en JSON comme avant
      fetch(`http://localhost:8000/api/collaborateurs/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          projetId: form.projetId || null,
        }),
      })
        .then(async (res) => {
          setLoading(false);
          if (res.ok) {
            setSnackbar({
              open: true,
              message: "Collaborateur modifié avec succès !",
              severity: "success",
            });
            setTimeout(() => navigate(`/collaborateurs/${id}`), 1200);
          } else {
            const err = await res.json();
            setSnackbar({
              open: true,
              message:
                "Erreur lors de la modification du collaborateur : " +
                (err.error || res.statusText),
              severity: "error",
            });
          }
        })
        .catch(() => {
          setLoading(false);
          setSnackbar({
            open: true,
            message: "Erreur de connexion",
            severity: "error",
          });
        });
    }
  };

  return (
    <Container
      maxWidth="sm"
      sx={{ display: "flex", flexDirection: "column", mb: 4 }}
    >
      <Paper
        elevation={3}
        sx={{
          width: "100%",
          borderRadius: 0,
          boxShadow: "0 4px 24px 0 rgba(60,72,88,0.10)",
          p: { xs: 2, sm: 4 },
        }}
      >
        <Box sx={{ mb: 3, textAlign: "center" }}>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              color: "#0a2342",
              letterSpacing: 1,
              mb: 0.5,
            }}
          >
            Modifier un collaborateur
          </Typography>
          <Typography variant="subtitle2" sx={{ color: "#4f5b62" }}>
            Modifiez les informations du collaborateur
          </Typography>
        </Box>
        <form onSubmit={handleSubmit} autoComplete="off">
          <Grid container spacing={3}>
            {/* Première ligne : Nom et Email */}
            <Grid item xs={12} sm={6}>
              <label
                htmlFor="nom-collab"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Nom{" "}
                <span style={{ color: "#b91c1c", fontSize: 13, marginLeft: 6 }}>
                  (non modifiable)
                </span>
              </label>
              <input
                id="nom-collab"
                name="nom"
                type="text"
                value={form.nom}
                readOnly
                required
                placeholder="Nom..."
                style={{
                  width: "100%",
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f3f4f6",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                  color: "#888",
                  cursor: "not-allowed",
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <label
                htmlFor="email-collab"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Email
              </label>
              <input
                id="email-collab"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="Email..."
                style={{
                  width: "114%",
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                }}
              />
            </Grid>
            {/* Ligne suivante : Poste et Téléphone */}
            <Grid item xs={12} sm={6}>
              <label
                htmlFor="poste-collab"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Poste
              </label>
              <input
                id="poste-collab"
                name="poste"
                type="text"
                value={form.poste}
                onChange={handleChange}
                placeholder="Poste..."
                style={{
                  width: "100%",
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <label
                htmlFor="telephone-collab"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Téléphone
              </label>
              <input
                id="telephone-collab"
                name="telephone"
                type="text"
                value={form.telephone}
                onChange={handleChange}
                placeholder="Téléphone..."
                style={{
                  width: "114%",
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                }}
              />
            </Grid>
            {/* Ligne suivante : Adresse et Projet */}
            <Grid item xs={12} sm={6}>
              <label
                htmlFor="adresse-collab"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Adresse
              </label>
              <input
                id="adresse-collab"
                name="adresse"
                type="text"
                value={form.adresse}
                onChange={handleChange}
                placeholder="Adresse..."
                style={{
                  width: "100%",
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <label
                htmlFor="date-naissance-collab"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Date de naissance{" "}
                <span style={{ color: "#b91c1c", fontSize: 13, marginLeft: 6 }}>
                  (non modifia...)
                </span>
              </label>
              <input
                id="date-naissance-collab"
                name="date_naissance"
                type="date"
                value={
                  form.date_naissance ? form.date_naissance.slice(0, 10) : ""
                }
                readOnly
                style={{
                  width: "100%",
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f3f4f6",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                  color: "#888",
                  cursor: "not-allowed",
                }}
              />
            </Grid>
            {/* Ligne suivante : Projet et Date d'embauche */}
            <Grid item xs={12} sm={6}>
              <label
                htmlFor="projet-collab"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Projet
              </label>
              <select
                id="projet-collab"
                name="projetId"
                value={form.projetId || ""}
                onChange={handleChange}
                style={{
                  width: "220px",
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                }}
              >
                <option value="">Aucun</option>
                {projets.map((p) => (
                  <option
                    key={p.id}
                    value={p.id}
                    style={{
                      maxWidth: "100px",
                      textOverflow: "ellipsis",
                      overflow: "hidden",
                      whiteSpace: "nowrap",
                      display: "block",
                    }}
                  >
                    {p.nom.length > 10 ? p.nom.slice(0, 18) + "..." : p.nom}
                  </option>
                ))}
              </select>
            </Grid>
            <Grid item xs={12} sm={6}>
              <label
                htmlFor="date-embauche-collab"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Date d'embauche{" "}
                <span style={{ color: "#b91c1c", fontSize: 13, marginLeft: 6 }}>
                  (non modifiable)
                </span>
              </label>
              <input
                id="date-embauche-collab"
                name="date_embauche"
                type="date"
                value={
                  form.date_embauche ? form.date_embauche.slice(0, 10) : ""
                }
                readOnly
                style={{
                  width: "100%",
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f3f4f6",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                  color: "#888",
                  cursor: "not-allowed",
                }}
              />
            </Grid>
            {/* Ligne suivante : Photo seule */}
            <Grid item xs={12} sm={6}>
              <label
                htmlFor="photo-collab"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Photo{" "}
                <span style={{ color: "#b91c1c", fontSize: 13, marginLeft: 6 }}>
                  (non modifiable)
                </span>
              </label>
              {form.photo && typeof form.photo === "string" && (
                <img
                  src={
                    form.photo.startsWith("/")
                      ? `http://localhost:8000${form.photo}`
                      : form.photo
                  }
                  alt="photo"
                  style={{
                    maxWidth: 80,
                    maxHeight: 60,
                    marginBottom: 8,
                    borderRadius: 4,
                    display: "block",
                  }}
                />
              )}
              {!form.photo && form.nom && (
                <img
                  src={
                    collaborateur &&
                    collaborateur.photo &&
                    typeof collaborateur.photo === "string"
                      ? collaborateur.photo.startsWith("/")
                        ? `http://localhost:8000${collaborateur.photo}`
                        : collaborateur.photo
                      : ""
                  }
                  alt="photo"
                  style={{
                    maxWidth: 80,
                    maxHeight: 60,
                    marginBottom: 8,
                    borderRadius: 4,
                    display:
                      collaborateur && collaborateur.photo ? "block" : "none",
                  }}
                />
              )}
              <input
                id="photo-collab"
                name="photo"
                type="file"
                accept="image/*"
                disabled
                style={{
                  width: "133%",
                  fontSize: 15,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f3f4f6",
                  marginBottom: 0,
                  padding: "12px 14px",
                  color: "#888",
                  cursor: "not-allowed",
                }}
              />
              {form.photo && typeof form.photo !== "string" && (
                <span style={{ fontSize: 13, color: "#333" }}>
                  {form.photo.name}
                </span>
              )}
            </Grid>
            <Grid item xs={12}>
              <Stack
                direction="row"
                spacing={2}
                justifyContent="flex-end"
                sx={{ mt: 2 }}
              >
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  disabled={loading}
                  sx={{ px: 2, fontWeight: 600, fontSize: 16, borderRadius: 1 }}
                  startIcon={<SaveIcon />}
                >
                  {loading
                    ? "Enregistrement..."
                    : "Enregistrer les modifications"}
                </Button>
                <Button
                  variant="outlined"
                  color="primary"
                  onClick={() => navigate(`/clients`)}
                >
                  Annuler
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </form>
      </Paper>
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity={snackbar.severity} sx={{ width: "100%" }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}

function ClientEditForm() {
  const { id } = useParams();
  const [form, setForm] = React.useState({
    nom: "",
    email: "",
    secteurActivite: "",
    adresse: "",
    telephone: "",
    logo: "",
    mdp: "",
  });
  const [client, setClient] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  const [snackbar, setSnackbar] = React.useState({
    open: false,
    message: "",
    severity: "success",
  });
  const navigate = useNavigate();

  React.useEffect(() => {
    if (id) {
      setLoading(true);
      fetch(`http://localhost:8000/api/clients`)
        .then((res) => res.json())
        .then((data) => {
          const found = data.find((c) => c.id === parseInt(id));
          setClient(found || null);
          setForm({
            nom: found?.nom || "",
            email: found?.email || "",
            secteurActivite: found?.secteurActivite || "",
            adresse: found?.adresse || "",
            telephone: found?.telephone || "",
            logo: found?.logo || "",
            mdp: found?.mdp || "",
          });
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === "file") {
      setForm((f) => ({ ...f, logo: files[0] || null }));
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    if (form.logo && typeof form.logo !== "string") {
      const formData = new FormData();
      formData.append("nom", form.nom);
      formData.append("email", form.email);
      formData.append("secteurActivite", form.secteurActivite);
      formData.append("adresse", form.adresse);
      formData.append("telephone", form.telephone);
      formData.append("logo", form.logo);
      fetch(`http://localhost:8000/api/clients/${id}`, {
        method: "PUT",
        body: formData,
      })
        .then(async (res) => {
          setLoading(false);
          if (res.ok) {
            setSnackbar({
              open: true,
              message: "Client modifié avec succès !",
              severity: "success",
            });
            setTimeout(() => navigate(`/clients/${id}`), 1200);
          } else {
            const err = await res.json();
            setSnackbar({
              open: true,
              message:
                "Erreur lors de la modification du client : " +
                (err.error || res.statusText),
              severity: "error",
            });
          }
        })
        .catch(() => {
          setLoading(false);
          setSnackbar({
            open: true,
            message: "Erreur de connexion",
            severity: "error",
          });
        });
    } else {
      fetch(`http://localhost:8000/api/clients/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      })
        .then(async (res) => {
          setLoading(false);
          if (res.ok) {
            setSnackbar({
              open: true,
              message: "Client modifié avec succès !",
              severity: "success",
            });
            setTimeout(() => navigate(`/clients/${id}`), 1200);
          } else {
            const err = await res.json();
            setSnackbar({
              open: true,
              message:
                "Erreur lors de la modification du client : " +
                (err.error || res.statusText),
              severity: "error",
            });
          }
        })
        .catch(() => {
          setLoading(false);
          setSnackbar({
            open: true,
            message: "Erreur de connexion",
            severity: "error",
          });
        });
    }
  };

  if (loading)
    return (
      <div style={{ textAlign: "center", marginTop: 60 }}>Chargement...</div>
    );
  if (!client)
    return (
      <div
        style={{
          textAlign: "center",
          marginTop: 60,
          color: "#b71c1c",
          fontWeight: 600,
        }}
      >
        Client introuvable.
      </div>
    );

  return (
    <Container
      maxWidth="sm"
      sx={{ display: "flex", flexDirection: "column", mb: 4 }}
    >
      <Paper
        elevation={3}
        sx={{
          width: "100%",
          borderRadius: 0,
          boxShadow: "0 4px 24px 0 rgba(60,72,88,0.10)",
          p: { xs: 2, sm: 4 },
        }}
      >
        <Box sx={{ mb: 3, textAlign: "center" }}>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              color: "#0a2342",
              letterSpacing: 1,
              mb: 0.5,
            }}
          >
            Modifier un client
          </Typography>
          <Typography variant="subtitle2" sx={{ color: "#4f5b62" }}>
            Modifiez les informations du client
          </Typography>
        </Box>
        <form onSubmit={handleSubmit} autoComplete="off">
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <label
                htmlFor="nom-client"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Nom
              </label>
              <input
                id="nom-client"
                name="nom"
                type="text"
                value={form.nom}
                onChange={handleChange}
                required
                placeholder="Nom..."
                style={{
                  width: "100%",
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <label
                htmlFor="email-client"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Email
              </label>
              <input
                id="email-client"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="Email..."
                style={{
                  width: "100%",
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <label
                htmlFor="telephone-client"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Téléphone
              </label>
              <input
                id="telephone-client"
                name="telephone"
                type="text"
                value={form.telephone}
                onChange={handleChange}
                required
                placeholder="Téléphone..."
                style={{
                  width: "100%",
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <label
                htmlFor="mdp-client"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Mot de passe{" "}
                <span style={{ color: "#b91c1c", fontSize: 13, marginLeft: 6 }}>
                  (non modifiable)
                </span>
              </label>
              <input
                id="mdp-client"
                name="mdp"
                type="text"
                value={
                  form.mdp
                    ? form.mdp.slice(0, 6) + "***" + form.mdp.slice(-4)
                    : ""
                }
                readOnly
                style={{
                  width: "100%",
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f3f4f6",
                  marginBottom: 0,
                  padding: "12px 14px",
                  color: "#888",
                  cursor: "not-allowed",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <label
                htmlFor="secteur-client"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Secteur d'activité
              </label>
              <input
                id="secteur-client"
                name="secteurActivite"
                type="text"
                value={form.secteurActivite}
                onChange={handleChange}
                required
                placeholder="Secteur d'activité..."
                style={{
                  width: "100%",
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <label
                htmlFor="adresse-client"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Adresse
              </label>
              <input
                id="adresse-client"
                name="adresse"
                type="text"
                value={form.adresse}
                onChange={handleChange}
                required
                placeholder="Adresse..."
                style={{
                  width: "100%",
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f9f6ff",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <label
                htmlFor="logo-client"
                style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
              >
                Logo{" "}
                <span style={{ color: "#b91c1c", fontSize: 13, marginLeft: 6 }}>
                  (non modifiable)
                </span>
              </label>
              <input
                id="logo-client"
                name="logo"
                type="file"
                accept="image/*"
                disabled
                style={{
                  width: "100%",
                  fontSize: 16,
                  borderRadius: 8,
                  border: "1.5px solid rgb(208, 208, 208)",
                  background: "#f3f4f6",
                  marginBottom: 0,
                  padding: "12px 14px",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  outline: "none",
                  color: "#888",
                  cursor: "not-allowed",
                }}
              />
              {form.logo && typeof form.logo === "string" && (
                <div style={{ marginTop: 8 }}>
                  <img
                    src={
                      form.logo.startsWith("/")
                        ? `http://localhost:8000${form.logo}`
                        : form.logo
                    }
                    alt="Aperçu logo"
                    style={{ maxWidth: 120, maxHeight: 80, borderRadius: 4 }}
                  />
                </div>
              )}
              {form.logo && typeof form.logo !== "string" && (
                <span style={{ fontSize: 13, color: "#333" }}>
                  {form.logo.name}
                </span>
              )}
            </Grid>
            <Grid item xs={12} sx={{ textAlign: "center", mt: 2 }}>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                disabled={loading}
                sx={{ px: 2, fontWeight: 600, fontSize: 16, borderRadius: 1 }}
                startIcon={<SaveIcon />}
              >
                {loading
                  ? "Enregistrement..."
                  : "Enregistrer les modifications"}
              </Button>
            </Grid>
            <Grid item xs={12} sx={{ textAlign: "center", mt: 1 }}>
              <Button
                variant="text"
                color="primary"
                onClick={() => navigate(`/clients/${id}`)}
                sx={{
                  padding: 2.5,
                  fontWeight: 500,
                  marginTop: 1,
                  height: 30,
                  border: "1px solid #0a2342",
                  "&:hover": { backgroundColor: "rgba(93, 113, 138, 0.17)" },
                }}
              >
                Annuler
              </Button>
            </Grid>
          </Grid>
        </form>
      </Paper>
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}

function AppContent() {
  const [pageData, setPageData] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  
  // Synchronisation dynamique du surnom admin
  const [adminSurnom, setAdminSurnom] = useState(
    localStorage.getItem("adminSurnom") || ""
  );
  
  // Vérification de l'authentification
  useEffect(() => {
    const isAuthenticated = localStorage.getItem("adminSurnom");
    const isLoginPage = location.pathname === "/login" || location.pathname === "/login/admin";
    const isBlogPage = location.pathname === "/blog";
    
    // Si l'utilisateur n'est pas connecté et n'est pas sur la page de login ou blog, rediriger vers login
    if (!isAuthenticated && !isLoginPage && !isBlogPage) {
      navigate("/login/admin");
      return;
    }
  }, [location.pathname, navigate]);
  
  useEffect(() => {
    const handleStorage = () => {
      setAdminSurnom(localStorage.getItem("adminSurnom") || "");
    };
    window.addEventListener("storage", handleStorage);
    // Mise à jour au montage
    handleStorage();
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  // Récupérer les données de page pour le logo
  useEffect(() => {
    fetch('http://localhost:8000/api/page')
      .then((res) => res.json())
      .then((data) => setPageData(data))
      .catch((err) => console.error('Erreur lors du chargement de la page:', err));
  }, []);
  // Pour le menu du surnom admin
  const [anchorEl, setAnchorEl] = useState(null);
  const handleSurnomClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleMenuClose = () => {
    setAnchorEl(null);
  };
  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    localStorage.removeItem("adminSurnom");
    window.location.href = "/login/admin";
  };
  const muiTheme = useTheme();
  const isMobile = useMediaQuery(muiTheme.breakpoints.down("sm"));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openPanel, setOpenPanel] = useState(false);
  const [openApparence, setOpenApparence] = useState(false);
  const [openReunions, setOpenReunions] = useState(false);
  const [showDemande, setShowDemande] = useState(true);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <div
      style={{
        position: "relative",
        height: "100%",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Toolbar sx={{ minHeight: 64, bgcolor: "#e5e7eb" }}>
        <div
          style={{
            width: "100%",
            textAlign: "center",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {pageData ? (
            pageData.logo ? (
              <img
                src={`http://localhost:8000/uploads/${pageData.logo}`}
                alt="Logo"
                style={{ height: 40, verticalAlign: "middle" }}
              />
            ) : (
              <Typography
                variant="h6"
                sx={{
                  color: "#0a2342",
                  fontWeight: 700,
                  letterSpacing: 1,
                }}
              >
                Dial Technologies
              </Typography>
            )
          ) : (
            <div style={{ height: 40, width: 40 }} />
          )}
        </div>
      </Toolbar>
      <Divider />
      <List
        style={{
          flex: 1,
          overflowY: "auto",
          maxHeight: "100vh",
          scrollbarWidth: "thin",
          scrollbarColor: "#b0b0b0 #e5e7eb",
        }}
      >
        <ListItem
          button
          component={Link}
          to="/pageAcceuil"
          onClick={() => setMobileOpen(false)}
          sx={{ minHeight: 28, "&:hover": { background: "#d1d5db" } }}
        >
          <ListItemIcon sx={{ color: "#111", minWidth: 28 }}>
            <HomeIcon sx={{ fontSize: 18 }} />
          </ListItemIcon>
          <ListItemText primary="Accueil" sx={{ color: "#111", fontSize: 1 }} />
        </ListItem>
        <ListItem
          button
          onClick={() => setOpenPanel((o) => !o)}
          sx={{ minHeight: 28, "&:hover": { background: "#d1d5db" } }}
        >
          <ListItemIcon sx={{ color: "#111", minWidth: 28 }}>
            <BusinessIcon sx={{ fontSize: 18 }} />
          </ListItemIcon>
          <ListItemText
            primary="Panneau de contrôle"
            sx={{ color: "#111", fontWeight: 700, fontSize: 8 }}
          />
          {openPanel ? (
            <ExpandLess sx={{ fontSize: 0 }} />
          ) : (
            <ExpandMore sx={{ fontSize: 0 }} />
          )}
        </ListItem>
        <Collapse in={openPanel} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            <ListItem
              button
              component={Link}
              to="/projets"
              onClick={() => setMobileOpen(false)}
              sx={{
                paddingLeft: "40px",
                paddingTop: "-30px",
                minHeight: 24,
                "&:hover": { background: "#d1d5db" },
              }}
            >
              <ListItemIcon sx={{ color: "#111", minWidth: 24 }}>
                <AssignmentIcon sx={{ fontSize: 16 }} />
              </ListItemIcon>
              <ListItemText
                primary="Projets"
                sx={{ color: "#111", fontSize: 1 }}
              />
            </ListItem>
            <ListItem
              button
              component={Link}
              to="/clients"
              onClick={() => setMobileOpen(false)}
              sx={{
                paddingLeft: "40px",
                minHeight: 24,
                "&:hover": { background: "#d1d5db" },
              }}
            >
              <ListItemIcon sx={{ color: "#111", minWidth: 24 }}>
                <PersonIcon sx={{ fontSize: 16 }} />
              </ListItemIcon>
              <ListItemText
                primary="Clients"
                sx={{ color: "#111", fontSize: 1 }}
              />
            </ListItem>
            <ListItem
              button
              component={Link}
              to="/collaborateurs"
              onClick={() => setMobileOpen(false)}
              sx={{
                paddingLeft: "40px",
                minHeight: 24,
                "&:hover": { background: "#d1d5db" },
              }}
            >
              <ListItemIcon sx={{ color: "#111", minWidth: 24 }}>
                <PeopleAltIcon sx={{ fontSize: 16 }} />
              </ListItemIcon>
              <ListItemText
                primary="Collaborateurs"
                sx={{ color: "#111", fontSize: 1 }}
              />
            </ListItem>
            <ListItem
              button
              component={Link}
              to="/recompenses"
              onClick={() => setMobileOpen(false)}
              sx={{
                paddingLeft: "40px",
                minHeight: 24,
                "&:hover": { background: "#d1d5db" },
              }}
            >
              <ListItemIcon sx={{ color: "#111", minWidth: 24 }}>
                <EmojiEventsIcon sx={{ fontSize: 16 }} />
              </ListItemIcon>
              <ListItemText
                primary="Récompenses"
                sx={{ color: "#111", fontSize: 1 }}
              />
            </ListItem>
            <ListItem
              button
              component={Link}
              to="/services"
              onClick={() => setMobileOpen(false)}
              sx={{
                paddingLeft: "40px",
                minHeight: 24,
                "&:hover": { background: "#d1d5db" },
              }}
            >
              <ListItemIcon sx={{ color: "#111", minWidth: 24 }}>
                <BuildIcon sx={{ fontSize: 16 }} />
              </ListItemIcon>
              <ListItemText
                primary="Services"
                sx={{ color: "#111", fontSize: 1 }}
              />
            </ListItem>
          </List>
        </Collapse>
        <ListItem
          button
          onClick={() => setOpenReunions((o) => !o)}
          sx={{ minHeight: 28, "&:hover": { background: "#d1d5db" } }}
        >
          <ListItemIcon sx={{ color: "#111", minWidth: 28 }}>
            <CalendarMonthIcon sx={{ fontSize: 18 }} />
          </ListItemIcon>
          <ListItemText
            primary="Réunions à venir"
            sx={{ color: "#111", fontSize: 1 }}
          />
          {openReunions ? (
            <ExpandLess sx={{ fontSize: 0 }} />
          ) : (
            <ExpandMore sx={{ fontSize: 0 }} />
          )}
        </ListItem>
        <Collapse in={openReunions} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            {showDemande && (
              <ListItem
                button
                component={Link}
                to="/demande"
                onClick={() => setMobileOpen(false)}
                sx={{
                  paddingLeft: "40px",
                  minHeight: 24,
                  "&:hover": { background: "#d1d5db" },
                }}
              >
                <ListItemIcon sx={{ color: "#111", minWidth: 24 }}>
                  <AssignmentIcon sx={{ fontSize: 16 }} />
                </ListItemIcon>
                <ListItemText
                  primary="Demandes"
                  sx={{ color: "#111", fontSize: 1 }}
                />
              </ListItem>
            )}
            <ListItem
              button
              component={Link}
              to="/demandes-acceptees"
              onClick={() => setMobileOpen(false)}
              sx={{
                paddingLeft: "40px",
                minHeight: 24,
                "&:hover": { background: "#d1d5db" },
              }}
            >
              <ListItemIcon sx={{ color: "#111", minWidth: 24 }}>
                <CheckCircleIcon sx={{ fontSize: 16 }} />
              </ListItemIcon>
              <ListItemText
                primary="Demandes acceptées"
                sx={{ color: "#111", fontSize: 1 }}
              />
            </ListItem>
            <ListItem
              button
              component={Link}
              to="/demandes-refusees"
              onClick={() => setMobileOpen(false)}
              sx={{
                paddingLeft: "40px",
                minHeight: 24,
                "&:hover": { background: "#d1d5db" },
              }}
            >
              <ListItemIcon sx={{ color: "#111", minWidth: 24 }}>
                <WarningAmberIcon sx={{ fontSize: 16 }} />
              </ListItemIcon>
              <ListItemText
                primary="Demandes refusées"
                sx={{ color: "#111", fontSize: 1 }}
              />
            </ListItem>
          </List>
        </Collapse>
        <ListItem
          button
          onClick={() => setOpenApparence((o) => !o)}
          sx={{ minHeight: 28, "&:hover": { background: "#d1d5db" } }}
        >
          <ListItemIcon sx={{ color: "#111", minWidth: 28 }}>
            <PaletteIcon sx={{ fontSize: 18 }} />
          </ListItemIcon>
          <ListItemText
            primary="Apparence"
            sx={{ color: "#111", fontSize: 1 }}
          />
        </ListItem>
        <Collapse in={openApparence} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            <ListItem
              button
              component={Link}
              to="/page"
              onClick={() => setMobileOpen(false)}
              sx={{
                paddingLeft: "40px",
                minHeight: 24,
                "&:hover": { background: "#d1d5db" },
              }}
            >
              <ListItemIcon sx={{ color: "#111", minWidth: 24 }}>
                <DashboardIcon sx={{ fontSize: 16 }} />
              </ListItemIcon>
              <ListItemText
                primary="Page d'accueil"
                sx={{ color: "#111", fontSize: 1 }}
              />
            </ListItem>
            <ListItem
              button
              component={Link}
              to="/articles"
              onClick={() => setMobileOpen(false)}
              sx={{
                paddingLeft: "40px",
                minHeight: 24,
                "&:hover": { background: "#d1d5db" },
              }}
            >
              <ListItemIcon sx={{ color: "#111", minWidth: 24 }}>
                <AssignmentIcon sx={{ fontSize: 16 }} />
              </ListItemIcon>
              <ListItemText
                primary="Articles"
                sx={{ color: "#111", fontSize: 1 }}
              />
            </ListItem>
          </List>
        </Collapse>
      </List>
      {adminSurnom && (
        <div
          onClick={() => navigate("/admin-profil")}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
            textAlign: "left",
            fontWeight: 700,
            color: "#fff",
            fontSize: 16,
            margin: "0 0 0 0",
            cursor: "pointer",
            userSelect: "none",
            transition: "background 0.2s, color 0.2s",
            background: "#0a2342",
            padding: "12px 0 12px 14px",
            borderTop: "1px solid #e0e0e0",
          }}
          onMouseOver={(e) => (e.currentTarget.style.background = "#16335a")}
          onMouseOut={(e) => (e.currentTarget.style.background = "#0a2342")}
        >
          <PersonIcon style={{ fontSize: 18, marginRight: 8, color: "#fff" }} />
          {adminSurnom}
        </div>
      )}
      <style>{`
        .MuiDrawer-paper::-webkit-scrollbar {
          width: 6px;
        }
        .MuiDrawer-paper::-webkit-scrollbar-thumb {
          background: #b0b0b0;
          border-radius: 4px;
        }
        .MuiDrawer-paper::-webkit-scrollbar-track {
          background: #e5e7eb;
        }
      `}</style>
      <style>{`
        .MuiDrawer-paper > div::-webkit-scrollbar {
          width: 8px;
        }
        .MuiDrawer-paper > div::-webkit-scrollbar-thumb {
          background: #b0b0b0;
          border-radius: 4px;
        }
        .MuiDrawer-paper > div::-webkit-scrollbar-track {
          background: #e5e7eb;
        }
      `}</style>
    </div>
  );
  if (location.pathname === "/") {
    return <UserPage />;
  }
  // Afficher BlogPage sans layout admin
  if (location.pathname === "/blog") {
    return <BlogPage />;
  }
  // Afficher les pages d'articles utilisateur sans layout admin
  if (location.pathname.startsWith("/article/")) {
    return (
      <Routes>
        <Route path="/article/:id" element={<UserArticleDetailPage />} />
      </Routes>
    );
  }
  // Afficher LoginPage sans layout admin si sur /login ou /login/admin
  if (location.pathname === "/login" || location.pathname === "/login/admin") {
    return <LoginPage />;
  }

  return (
    <Box
      sx={{
        display: "flex",
        bgcolor: "background.default",
        minHeight: "100vh",
      }}
    >
      <AppBar
        position="fixed"
        color="primary"
        sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}
      >
        <Toolbar>
          {isMobile && (
            <IconButton
              color="inherit"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
          )}
          {pageData && pageData.logo ? (
            <img
              src={`http://localhost:8000/uploads/${pageData.logo}`}
              alt="Logo"
              style={{ maxHeight: 48, display: "block", margin: "0 8px 0 0" }}
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />
          ) : null}
          <div style={{ flex: 1 }}></div>
          {adminSurnom && (
            <Box sx={{ display: "flex", alignItems: "center", ml: 2 }}>
              <PersonIcon sx={{ color: "#fff", fontSize: 18, mr: 1 }} />
              <Typography
                variant="subtitle1"
                sx={{
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: 15,
                  marginLeft: 0,
                  marginRight: 0,
                  letterSpacing: 0.5,
                  textShadow: "0 1px 2px rgba(0,0,0,0.08)",
                  alignSelf: "center",
                }}
              >
                {adminSurnom}
              </Typography>
            </Box>
          )}
        </Toolbar>
      </AppBar>
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
        aria-label="menu navigation"
      >
        <Drawer
          variant={isMobile ? "temporary" : "permanent"}
          open={isMobile ? mobileOpen : true}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", sm: "block" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
              bgcolor: "#e5e7eb", // gris très clair pour le menu
              borderRight: "1px solid #e0e0e0",
              overflowY: "auto",
              scrollbarWidth: "thin",
              scrollbarColor: "#b0b0b0 #e5e7eb",
            },
          }}
        >
          {drawer}
        </Drawer>
      </Box>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, sm: 4 },
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          mt: 8,
          minHeight: "100vh",
          transition: "margin 0.3s",
        }}
      >
        <Routes>
          {/* Admin / back-office */}
          <Route path="/pageAcceuil" element={<Dashboard />} />
          <Route path="/page" element={<PageAcceuil />} />

          <Route
            path="/projets"
            element={
              <ProjetsTable onAddClick={() => navigate("/projets/ajout")} />
            }
          />
          <Route path="/projets/ajout" element={<ProjetForm />} />
          <Route path="/projets/:id" element={<ProjetDetail />} />
          <Route path="/projets/:id/modifier" element={<ProjetEditForm />} />
          <Route path="/projets/:id/attention" element={<ProjetAttention />} />
          <Route path="/projets/supprime" element={<ProjetSupprime />} />
          <Route path="/clients" element={<ClientsTable />} />
                <Route path="/clients/ajout" element={<AjoutClient />} />
                <Route path="/clients/:id" element={<ClientDetail />} />
                <Route path="/clients/:id/attention" element={<ClientAttention />} />
                <Route path="/clients/:id/modifier" element={<ClientEditForm />} />
                <Route path="/clients/supprime" element={<ClientSupprime />} />

          <Route path="/collaborateurs" element={<CollaborateursTable />} />
          <Route
            path="/collaborateurs/ajout"
            element={<AjoutCollaborateur />}
          />
          <Route path="/collaborateurs/:id" element={<CollaborateurDetail />} />
          <Route
            path="/collaborateurs/:id/attention"
            element={<CollaborateurAttention />}
          />
          <Route
            path="/collaborateurs/:id/modifier"
            element={<CollaborateurEditForm />}
          />
          <Route
            path="/collaborateurs/supprime"
            element={<CollaborateurSupprime />}
          />

          <Route path="/recompenses" element={<RecompensesTable />} />
          <Route path="/recompenses/ajout" element={<AjoutRecompense />} />
          <Route path="/recompenses/:id" element={<RecompenseDetail />} />
          <Route
            path="/recompenses/:id/attention"
            element={<RecompenseAttention />}
          />
          <Route
            path="/recompenses/:id/modifier"
            element={<RecompenseEditForm />}
          />
          <Route
            path="/recompenses/supprime"
            element={<RecompenseSupprime />}
          />

          <Route path="/services" element={<ServicesTable />} />
          <Route path="/services/ajout" element={<AjoutService />} />
          <Route path="/services/:id" element={<DetailService />} />
          <Route path="/services/:id/modifier" element={<FormEditService />} />
          <Route
            path="/services/:id/attention"
            element={<ServiceAttention />}
          />
          <Route path="/services/supprime" element={<ServiceSupprime />} />
          <Route path="/articles" element={<ArticlesPage />} />
          <Route path="/articles/create" element={<CreateArticlePage />} />
          <Route path="/articles/:id" element={<ArticleDetailPage />} />
          <Route path="/articles/:id/edit" element={<CreateArticlePage />} />
          {/* Front / user side - moved to App level */}
          <Route path="/page" element={<PageAcceuil />} />
          <Route path="/login/admin" element={<LoginPage />} />
          <Route path="/admin-profil" element={<AdminProfil />} />
          <Route path="/demande" element={<Demande />} />
          <Route path="/demandes-acceptees" element={<DemandesAcceptees />} />
          <Route path="/demandes-refusees" element={<DemandesRefusees />} />
        </Routes>
      </Box>
      <style>{`
        .MuiDrawer-paper::-webkit-scrollbar {
          width: 8px;
        }
        .MuiDrawer-paper::-webkit-scrollbar-thumb {
          background: #b0b0b0;
          border-radius: 4px;
        }
        .MuiDrawer-paper::-webkit-scrollbar-track {
          background: #e5e7eb;
        }
      `}</style>
    </Box>
  );
}

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          {/* Routes publiques sans menu admin */}
          <Route path="/" element={<UserPage />} />
          <Route path="/clientsprojet/:id" element={<ClientsProjet />} />
          <Route path="/article/:id" element={<UserArticleDetailPage />} />
          
          {/* Routes admin avec menu */}
          <Route path="/*" element={<AppContent />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
