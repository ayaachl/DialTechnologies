import React, { useEffect, useState } from 'react';
import { Container, Paper, Box, Typography, Grid, Button, Snackbar, Alert } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import SaveIcon from '@mui/icons-material/Save';

export default function FormEditService() {
  const { id } = useParams();
  const [form, setForm] = useState({
    nom: '',
    description: '',
    icone: '',
  });
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:8000/api/services`)
      .then(res => res.json())
      .then(data => {
        const found = data.find(s => s.id === parseInt(id));
        if (found) setForm({ nom: found.nom || '', description: found.description || '', icone: found.icone || '' });
      });
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    fetch(`http://localhost:8000/api/services/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
      .then(async res => {
        setLoading(false);
        if (res.ok) {
          setSnackbar({ open: true, message: 'Service modifié avec succès !', severity: 'success' });
          setTimeout(() => navigate(`/services/${id}`), 1200);
        } else {
          const err = await res.json();
          setSnackbar({ open: true, message: 'Erreur lors de la modification : ' + (err.error || res.statusText), severity: 'error' });
        }
      })
      .catch(() => {
        setLoading(false);
        setSnackbar({ open: true, message: 'Erreur de connexion', severity: 'error' });
      });
  };

  // Liste d’icônes proposées (reprends la même liste que pour l’ajout)
  const iconesDisponibles = [
    // Icônes existantes
    'fa-solid fa-code', 'fa-solid fa-user', 'fa-solid fa-cog', 'fa-solid fa-star', 'fa-solid fa-briefcase',
    'fa-solid fa-chart-line', 'fa-solid fa-laptop', 'fa-solid fa-bolt', 'fa-solid fa-heart', 'fa-solid fa-shield-halved',
    'fa-solid fa-wrench', 'fa-solid fa-database', 'fa-solid fa-globe', 'fa-solid fa-cloud', 'fa-solid fa-mobile',
    'fa-solid fa-desktop', 'fa-solid fa-lightbulb', 'fa-solid fa-lock', 'fa-solid fa-unlock', 'fa-solid fa-paper-plane',
    'fa-solid fa-envelope', 'fa-solid fa-phone', 'fa-solid fa-calendar', 'fa-solid fa-clock', 'fa-solid fa-bug',
    'fa-solid fa-rocket', 'fa-solid fa-sitemap', 'fa-solid fa-users', 'fa-solid fa-user-tie', 'fa-solid fa-gear',
    'fa-solid fa-file', 'fa-solid fa-folder', 'fa-solid fa-search', 'fa-solid fa-eye', 'fa-solid fa-chart-pie',
    'fa-solid fa-arrow-up-right-dots', 'fa-solid fa-arrow-trend-up', 'fa-solid fa-graduation-cap', 'fa-solid fa-pen',
    'fa-solid fa-check', 'fa-solid fa-xmark', 'fa-solid fa-circle-info', 'fa-solid fa-question', 'fa-solid fa-exclamation',
    'fa-solid fa-thumbs-up', 'fa-solid fa-thumbs-down', 'fa-solid fa-leaf', 'fa-solid fa-tree', 'fa-solid fa-recycle',
    'fa-solid fa-money-bill', 'fa-solid fa-credit-card', 'fa-solid fa-car', 'fa-solid fa-truck', 'fa-solid fa-building',
    'fa-solid fa-house', 'fa-solid fa-map', 'fa-solid fa-location-dot', 'fa-solid fa-road', 'fa-solid fa-plane',
    'fa-solid fa-ship', 'fa-solid fa-train', 'fa-solid fa-bicycle', 'fa-solid fa-medal', 'fa-solid fa-trophy',
    'fa-solid fa-award', 'fa-solid fa-microchip', 'fa-solid fa-robot', 'fa-solid fa-brain', 'fa-solid fa-flask',
    'fa-solid fa-dna', 'fa-solid fa-stethoscope', 'fa-solid fa-hospital', 'fa-solid fa-grip', 'fa-solid fa-bars',
    'fa-solid fa-list', 'fa-solid fa-table', 'fa-solid fa-chart-bar', 'fa-solid fa-chart-area', 'fa-solid fa-chart-column',
    'fa-solid fa-chart-gantt', 'fa-solid fa-chart-simple', 'fa-solid fa-diagram-project', 'fa-solid fa-network-wired',
    'fa-solid fa-server', 'fa-solid fa-database', 'fa-solid fa-code-branch', 'fa-solid fa-git-alt', 'fa-solid fa-terminal',
    'fa-solid fa-key', 'fa-solid fa-shield', 'fa-solid fa-fire', 'fa-solid fa-water', 'fa-solid fa-sun', 'fa-solid fa-moon',
    'fa-solid fa-star-half-stroke', 'fa-solid fa-magnet', 'fa-solid fa-bell', 'fa-solid fa-bell-slash', 'fa-solid fa-volume-up',
    'fa-solid fa-volume-mute', 'fa-solid fa-music', 'fa-solid fa-camera', 'fa-solid fa-video', 'fa-solid fa-image',
    'fa-solid fa-palette', 'fa-solid fa-brush', 'fa-solid fa-cube', 'fa-solid fa-cubes', 'fa-solid fa-layer-group',
    'fa-solid fa-puzzle-piece', 'fa-solid fa-gamepad', 'fa-solid fa-tasks', 'fa-solid fa-clipboard', 'fa-solid fa-book',
    'fa-solid fa-book-open', 'fa-solid fa-grip-lines', 'fa-solid fa-ellipsis-h', 'fa-solid fa-ellipsis-v',
    'fa-solid fa-dog', 'fa-solid fa-cat', 'fa-solid fa-crow', 'fa-solid fa-fish', 'fa-solid fa-horse', 'fa-solid fa-otter',
    'fa-solid fa-spider', 'fa-solid fa-frog', 'fa-solid fa-hippo', 'fa-solid fa-dragon', 'fa-solid fa-apple-whole',
    'fa-solid fa-lemon', 'fa-solid fa-carrot', 'fa-solid fa-ice-cream', 'fa-solid fa-burger', 'fa-solid fa-pizza-slice',
    'fa-solid fa-bread-slice', 'fa-solid fa-egg', 'fa-solid fa-bacon', 'fa-solid fa-hotdog', 'fa-solid fa-mug-hot',
    'fa-solid fa-wine-glass', 'fa-solid fa-beer-mug-empty', 'fa-solid fa-cocktail', 'fa-solid fa-futbol', 'fa-solid fa-basketball',
    'fa-solid fa-baseball', 'fa-solid fa-volleyball', 'fa-solid fa-table-tennis-paddle-ball', 'fa-solid fa-dumbbell',
    'fa-solid fa-person-running', 'fa-solid fa-bicycle',
      'fa-solid fa-briefcase',         // Business
      'fa-solid fa-building',          // Immeuble
      'fa-solid fa-chart-line',        // Croissance
      'fa-solid fa-chart-pie',         // Statistiques
      'fa-solid fa-chart-bar',         // Graphique
      'fa-solid fa-chart-area',        // Graphique zone
      'fa-solid fa-table',             // Tableur
      'fa-solid fa-users',             // Équipe
      'fa-solid fa-user-tie',          // Manager
      'fa-solid fa-user',              // Utilisateur
      'fa-solid fa-user-group',        // Groupe
      'fa-solid fa-network-wired',     // Réseau
      'fa-solid fa-server',            // Serveur
      'fa-solid fa-database',          // Base de données
      'fa-solid fa-laptop',            // Ordinateur portable
      'fa-solid fa-desktop',           // Ordinateur bureau
      'fa-solid fa-mobile',            // Mobile
      'fa-solid fa-envelope',          // Email
      'fa-solid fa-phone',             // Téléphone
      'fa-solid fa-calendar',          // Calendrier
      'fa-solid fa-clock',             // Horloge
      'fa-solid fa-file',              // Fichier
      'fa-solid fa-folder',            // Dossier
      'fa-solid fa-clipboard',         // Bloc-notes
      'fa-solid fa-pen',               // Stylo
      'fa-solid fa-pen-nib',           // Plume
      'fa-solid fa-gear',              // Paramètres
      'fa-solid fa-cog',               // Rouage
      'fa-solid fa-wrench',            // Clé
      'fa-solid fa-key',               // Clé sécurité
      'fa-solid fa-shield-halved',     // Sécurité
      'fa-solid fa-lock',              // Cadenas
      'fa-solid fa-unlock',            // Déverrouiller
      'fa-solid fa-search',            // Recherche
      'fa-solid fa-magnifying-glass',  // Loupe
      'fa-solid fa-briefcase-medical', // Mallette médicale
      'fa-solid fa-sitemap',           // Organigramme
      'fa-solid fa-project-diagram',   // Projet
      'fa-solid fa-code',              // Code
      'fa-solid fa-terminal',          // Terminal
      'fa-solid fa-cloud',             // Cloud
      'fa-solid fa-paper-plane',       // Envoi
      'fa-solid fa-credit-card',       // Carte bancaire
      'fa-solid fa-money-bill',        // Billet
      'fa-solid fa-file-invoice',      // Facture
      'fa-solid fa-file-contract',     // Contrat
      'fa-solid fa-people-arrows',     // Collaboration
      'fa-solid fa-handshake',         // Accord
      'fa-solid fa-people-group',      // Groupe pro
      'fa-solid fa-graduation-cap',    // Formation
      'fa-solid fa-lightbulb',         // Idée
      'fa-solid fa-bolt',              // Énergie/innovation
      'fa-solid fa-award',             // Récompense
      'fa-solid fa-trophy',            // Trophée
      'fa-solid fa-medal',             // Médaille
      'fa-solid fa-rocket',            // Croissance/innovation
      'fa-solid fa-globe',             // International
      'fa-solid fa-map',               // Carte
      'fa-solid fa-location-dot',      // Localisation
      'fa-solid fa-clipboard-list',    // Liste tâches
      'fa-solid fa-tasks',             // Tâches
      'fa-solid fa-layer-group',       // Organisation
      'fa-solid fa-bars',              // Menu
      'fa-solid fa-list',              // Liste
      'fa-solid fa-check',             // Validation
      'fa-solid fa-xmark',             // Refus
      'fa-solid fa-circle-info',       // Info
      'fa-solid fa-question',          // Question
      'fa-solid fa-exclamation',       // Attention
      'fa-solid fa-bell',              // Notification
      'fa-solid fa-bell-slash',        // Notification off
      'fa-solid fa-microchip',         // Tech
      'fa-solid fa-robot',             // Automatisation
      'fa-solid fa-brain',             // Intelligence
      'fa-solid fa-flask',             // Recherche
      'fa-solid fa-dna',               // Science
      'fa-solid fa-stethoscope',       // Santé
      'fa-solid fa-hospital',          // Hôpital
    // Populaires supplémentaires
    'fa-solid fa-heart-circle-check', 'fa-solid fa-face-smile', 'fa-solid fa-face-laugh', 'fa-solid fa-face-grin-stars',
    'fa-solid fa-face-surprise', 'fa-solid fa-face-sad-tear', 'fa-solid fa-face-angry', 'fa-solid fa-face-tired',
    'fa-solid fa-hands-clapping', 'fa-solid fa-hands-holding', 'fa-solid fa-hands-praying', 'fa-solid fa-handshake',
    'fa-solid fa-people-group', 'fa-solid fa-people-arrows', 'fa-solid fa-people-robbery', 'fa-solid fa-people-carry-box',
    'fa-solid fa-earth-europe', 'fa-solid fa-earth-americas', 'fa-solid fa-earth-asia', 'fa-solid fa-earth-africa',
    'fa-solid fa-tree-city', 'fa-solid fa-mountain', 'fa-solid fa-anchor', 'fa-solid fa-bolt-lightning',
    'fa-solid fa-bus', 'fa-solid fa-campground', 'fa-solid fa-chess', 'fa-solid fa-chess-knight', 'fa-solid fa-chess-rook',
    'fa-solid fa-cloud-sun', 'fa-solid fa-couch', 'fa-solid fa-dice', 'fa-solid fa-drum', 'fa-solid fa-feather',
    'fa-solid fa-fingerprint', 'fa-solid fa-gem', 'fa-solid fa-gift', 'fa-solid fa-glass-water', 'fa-solid fa-hammer',
    'fa-solid fa-hands-helping', 'fa-solid fa-hat-wizard', 'fa-solid fa-headphones', 'fa-solid fa-ice-cream',
    'fa-solid fa-keyboard', 'fa-solid fa-mitten', 'fa-solid fa-mug-saucer', 'fa-solid fa-paint-roller',
    'fa-solid fa-parachute-box', 'fa-solid fa-paw', 'fa-solid fa-pen-nib', 'fa-solid fa-piggy-bank',
    'fa-solid fa-plane-departure', 'fa-solid fa-plug', 'fa-solid fa-poo', 'fa-solid fa-ring', 'fa-solid fa-rocket',
    'fa-solid fa-route', 'fa-solid fa-satellite', 'fa-solid fa-seedling', 'fa-solid fa-shapes', 'fa-solid fa-shield-dog',
    'fa-solid fa-shoe-prints', 'fa-solid fa-skull', 'fa-solid fa-snowflake', 'fa-solid fa-snowman', 'fa-solid fa-socks',
    'fa-solid fa-spa', 'fa-solid fa-splotch', 'fa-solid fa-spray-can', 'fa-solid fa-stamp', 'fa-solid fa-star-of-life',
    'fa-solid fa-stroopwafel', 'fa-solid fa-suitcase', 'fa-solid fa-sun-plant-wilt', 'fa-solid fa-taxi', 'fa-solid fa-tractor',
    'fa-solid fa-tshirt', 'fa-solid fa-umbrella-beach', 'fa-solid fa-user-astronaut', 'fa-solid fa-user-ninja',
    'fa-solid fa-volleyball', 'fa-solid fa-wind', 'fa-solid fa-wine-bottle', 'fa-solid fa-wrench',
  ];

  return (
    <Container maxWidth='sm' sx={{ display: 'flex', flexDirection: 'column', mb: 4 }}>
      <Paper elevation={3} sx={{ width: '100%', borderRadius: 0, boxShadow: '0 4px 24px 0 rgba(60,72,88,0.10)', p: { xs: 2, sm: 4 } }}>
        <Box sx={{ mb: 3, textAlign: 'center' }}>
          <Typography variant="h5" sx={{ fontWeight: 700, color: '#0a2342', letterSpacing: 1, mb: 0.5 }}>
            Modifier un service
          </Typography>
          <Typography variant="subtitle2" sx={{ color: '#4f5b62' }}>
            Modifiez les informations du service
          </Typography>
        </Box>
        <form onSubmit={handleSubmit} autoComplete="off">
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <label htmlFor="nom-service" style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>Nom</label>
              <input
                id="nom-service"
                name="nom"
                type="text"
                value={form.nom}
                onChange={handleChange}
                required
                placeholder="Nom du service..."
                style={{
                  width: '100%',
                  fontSize: 16,
                  borderRadius: 8,
                  border: '1.5px solid rgb(208, 208, 208)',
                  background: '#f9f6ff',
                  marginBottom: 0,
                  padding: '12px 14px',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                  outline: 'none',
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <label htmlFor="description-service" style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>Description</label>
              <textarea
                id="description-service"
                name="description"
                value={form.description}
                onChange={handleChange}
                required
                placeholder="Description du service..."
                rows={3}
                style={{
                  width: '100%',
                  fontSize: 16,
                  borderRadius: 8,
                  border: '1.5px solid rgb(208, 208, 208)',
                  background: '#f9f6ff',
                  marginBottom: 0,
                  padding: '12px 14px',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                  outline: 'none',
                  resize: 'vertical'
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <label htmlFor="icone-service" style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>Icône (FontAwesome)</label>
              <input
                id="icone-service"
                name="icone"
                type="text"
                value={form.icone}
                onChange={handleChange}
                placeholder="fa-solid fa-code"
                style={{
                  width: '100%',
                  fontSize: 16,
                  borderRadius: 8,
                  border: '1.5px solid rgb(208, 208, 208)',
                  background: '#f9f6ff',
                  marginBottom: 0,
                  padding: '12px 14px',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                  outline: 'none',
                }}
              />
              <div style={{ maxHeight: 120, overflowY: 'auto', marginTop: 8, border: '1px solid #eee', borderRadius: 6, background: '#fff', padding: 6 }}>
                <Grid container spacing={1}>
                  {iconesDisponibles.map(icon => (
                    <Grid item xs={2} sm={1.5} md={1} key={icon}>
                      <Button
                        variant={form.icone === icon ? "contained" : "outlined"}
                        color="primary"
                        size="small"
                        sx={{ minWidth: 0, p: 1, borderRadius: 2 }}
                        onClick={() => setForm(f => ({ ...f, icone: icon }))}
                      >
                        <i className={icon} style={{ fontSize: 20 }}></i>
                      </Button>
                    </Grid>
                  ))}
                </Grid>
              </div>
            </Grid>
            <Grid item xs={12} sx={{ textAlign: 'center', mt: 2 }}>
              <Button type="submit" variant="contained" color="primary" disabled={loading} sx={{ px: 4, fontWeight: 600, borderRadius: 1 }} startIcon={<SaveIcon />}>
                {loading ? "Enregistrement..." : "Enregistrer les modifications"}
              </Button>
              <Button onClick={() => navigate(`/services/${id}`)} variant="outlined" color="primary" sx={{ ml: 2, fontWeight: 600, borderRadius: 1 }}>
                Annuler
              </Button>
            </Grid>
          </Grid>
        </form>
      </Paper>
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={() => setSnackbar({ ...snackbar, open: false })} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
} 