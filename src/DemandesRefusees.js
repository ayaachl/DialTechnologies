import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Stack,
  TextField,
  TablePagination,
  Button,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import CancelIcon from "@mui/icons-material/Cancel";
import EmailIcon from "@mui/icons-material/Email";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

export default function DemandesRefusees() {
  const [demandes, setDemandes] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [recherche, setRecherche] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: "" });
  const [sentIds, setSentIds] = useState(() => {
    const saved = localStorage.getItem("refusedSentIds");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    fetch("http://localhost:8000/api/demandes-refusees")
      .then((res) => res.json())
      .then((data) => {
        setDemandes(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((err) => {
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

  const handleEnvoyerEmail = async (dem) => {
    const to = dem.email;
    const subject = "Refus de votre demande";
    const body = `Bonjour ${dem.nomRaisonSociale},\n\nNous vous remercions pour votre demande et l’intérêt porté à OmniTECH.

Après étude, nous sommes au regret de vous informer qu’elle n’a pas pu aboutir favorablement.\n\nN’hésitez pas à nous recontacter pour toute précision ou pour échanger sur d’autres possibilités.\n\nCordialement.`;
    console.log("Envoi email:", { to, subject, body });
    try {
      const res = await fetch("http://localhost:8000/api/envoyer-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ to, subject, body }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSnackbar({ open: true, message: "Email envoyé !" });
        const newSentIds = [...sentIds, dem.id];
        setSentIds(newSentIds);
        localStorage.setItem("refusedSentIds", JSON.stringify(newSentIds));
      } else {
        console.error("Erreur API:", data.error || res.statusText);
        setSnackbar({
          open: true,
          message: "Erreur: " + (data.error || res.statusText),
        });
      }
    } catch (err) {
      console.error("Erreur réseau:", err);
      setSnackbar({ open: true, message: "Erreur réseau: " + err.message });
    }
  };

  let demandesAffichees = demandes.filter((dem) => {
    const r = recherche.toLowerCase();
    return (
      (dem.nomRaisonSociale &&
        dem.nomRaisonSociale.toLowerCase().includes(r)) ||
      (dem.email && dem.email.toLowerCase().includes(r)) ||
      (dem.objet && dem.objet.toLowerCase().includes(r)) ||
      (dem.message && dem.message.toLowerCase().includes(r))
    );
  });

  return (
    <>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        alignItems="center"
        justifyContent="flex-start"
        sx={{ mb: 2 }}
      >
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
                <SearchIcon sx={{ color: "action.active", ml: 1 }} />
              ),
            }}
          />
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
                  background: "#ffeaea",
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
                  background: "#ffeaea",
                  fontSize: 16,
                  py: 0.5,
                }}
              >
                Email
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: 700,
                  color: "#0a2342",
                  background: "#ffeaea",
                  fontSize: 16,
                  py: 0.5,
                }}
              >
                Objet
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: 700,
                  color: "#0a2342",
                  background: "#ffeaea",
                  fontSize: 16,
                  py: 0.5,
                }}
              >
                Message
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: 700,
                  color: "#0a2342",
                  background: "#ffeaea",
                  fontSize: 16,
                  py: 0.5,
                }}
              >
                Date
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: 700,
                  color: "#0a2342",
                  background: "#ffeaea",
                  fontSize: 16,
                  py: 0.5,
                }}
              >
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading && (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  Chargement...
                </TableCell>
              </TableRow>
            )}
            {error && (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ color: "red" }}>
                  {error}
                </TableCell>
              </TableRow>
            )}
            {!loading && !error && demandesAffichees.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  Aucune demande refusée trouvée.
                </TableCell>
              </TableRow>
            )}
            {!loading &&
              !error &&
              demandesAffichees
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((dem) => (
                  <TableRow
                    key={dem.id}
                    hover
                    sx={{
                      transition: "0.2s",
                      "&:hover": {
                        backgroundColor: "#f0f4f8",
                        cursor: "pointer",
                      },
                    }}
                  >
                    <TableCell sx={{ color: "#222", fontSize: 12 }}>
                      {dem.nomRaisonSociale}
                    </TableCell>
                    <TableCell sx={{ color: "#222", fontSize: 12 }}>
                      {dem.email}
                    </TableCell>
                    <TableCell sx={{ color: "#222", fontSize: 12 }}>
                      {dem.objet}
                    </TableCell>
                    <TableCell
                      sx={{
                        color: "#222",
                        fontSize: 12,
                        maxWidth: 200,
                        whiteSpace: "pre-line",
                        wordBreak: "break-word",
                      }}
                    >
                      {dem.message}
                    </TableCell>
                    <TableCell sx={{ color: "#222", fontSize: 12 }}>
                      {dem.dateEnvoi
                        ? new Date(dem.dateEnvoi).toLocaleString()
                        : ""}
                    </TableCell>
                    <TableCell>
                      {sentIds.includes(dem.id) ? (
                        <Button
                          variant="text"
                          size="small"
                          disabled
                          sx={{
                            background: "transparent",
                            color: "#9e9e9e",
                            fontWeight: 700,
                            borderRadius: 0.5,
                            minWidth: 36,
                            minHeight: 36,
                            p: 0.5,
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            boxShadow: "none",
                          }}
                        >
                          <EmailIcon sx={{ color: "#9e9e9e", fontSize: 22 }} />
                          <span style={{ color: "#9e9e9e", fontWeight: 700 }}>
                            Mail envoyé
                          </span>
                        </Button>
                      ) : (
                        <Button
                          variant="text"
                          size="small"
                          sx={{
                            background: "transparent",
                            color: "#EA4335",
                            fontWeight: 700,
                            borderRadius: 0.5,
                            minWidth: 36,
                            minHeight: 36,
                            p: 0.5,
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            boxShadow: "none",
                            "&:hover": {
                              background: "rgba(234,67,53,0.08)",
                              boxShadow: "none",
                            },
                          }}
                          onClick={() => handleEnvoyerEmail(dem)}
                        >
                          <EmailIcon sx={{ color: "#EA4335", fontSize: 22 }} />
                          <span style={{ color: "#EA4335", fontWeight: 700 }}>
                            envoyer un mail
                          </span>
                        </Button>
                      )}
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
          labelRowsPerPage="Demandes refusées par page"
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
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ open: false, message: "" })}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="success" sx={{ width: "100%" }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
}
