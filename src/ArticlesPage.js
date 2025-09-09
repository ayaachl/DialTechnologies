import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  IconButton,
  Chip,
  Avatar,
  Tabs,
  Tab,
  Paper,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Article as ArticleIcon,
  Preview as PreviewIcon,
  Build as BuildIcon,
  Visibility as VisibilityIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import ContentBuilder from './ContentBuilder';

function ArticlesPage() {
  const navigate = useNavigate();
  const [articles, setArticles] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingArticle, setEditingArticle] = useState(null);
  const [formData, setFormData] = useState({
    titre: '',
    contenu: '',
    auteur: '',
    image: '',
    statut: 'brouillon',
    contentElements: []
  });
  const [currentTab, setCurrentTab] = useState(0);
  const [previewMode, setPreviewMode] = useState(false);

  // Charger les articles depuis la base de données
  const fetchArticles = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/articles');
      const data = await response.json();
      if (data.success) {
        // Formater les dates pour l'affichage
        const formattedArticles = data.articles.map(article => ({
          ...article,
          dateCreation: new Date(article.dateCreation).toLocaleDateString('fr-FR')
        }));
        setArticles(formattedArticles);
      } else {
        console.error('Erreur lors du chargement des articles:', data.error);
      }
    } catch (error) {
      console.error('Erreur lors du chargement des articles:', error);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  const handleOpenDialog = (article = null) => {
    if (article) {
      setEditingArticle(article);
      setFormData({
        titre: article.titre,
        descriptionCourte: article.descriptionCourte,
        auteur: article.auteur,
        imageCouverture: article.imageCouverture,
        statut: article.statut,
        contentElements: article.contentElements || []
      });
    } else {
      setEditingArticle(null);
      setFormData({
        titre: '',
        descriptionCourte: '',
        auteur: 'Admin',
        imageCouverture: '',
        statut: 'brouillon',
        contentElements: []
      });
    }
    setCurrentTab(0);
    setPreviewMode(false);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingArticle(null);
    setCurrentTab(0);
    setPreviewMode(false);
    setFormData({
      titre: '',
      descriptionCourte: '',
      auteur: '',
      imageCouverture: '',
      statut: 'brouillon'
    });
  };

  const handleSaveArticle = async () => {
    try {
      if (editingArticle) {
        // Modifier l'article existant
        const response = await fetch(`http://localhost:8000/api/articles/${editingArticle.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData)
        });
        const data = await response.json();
        if (data.success) {
          // Recharger les articles
          fetchArticles();
        } else {
          console.error('Erreur lors de la modification:', data.error);
        }
      } else {
        // Ajouter un nouvel article
        const response = await fetch('http://localhost:8000/api/articles', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData)
        });
        const data = await response.json();
        if (data.success) {
          // Recharger les articles
          fetchArticles();
        } else {
          console.error('Erreur lors de la création:', data.error);
        }
      }
      handleCloseDialog();
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
    }
  };

  const renderPreviewElement = (element) => {
    switch (element.type) {
      case 'title-h1':
      case 'title-h2':
      case 'title-h3':
      case 'title-h4':
        const TitleTag = element.content.level || 'h2';
        return (
          <Typography variant={TitleTag} sx={{ fontWeight: 'bold', mb: 2 }}>
            {element.content.text}
          </Typography>
        );
      case 'paragraph':
        return (
          <Typography variant="body1" sx={{ mb: 2, whiteSpace: 'pre-wrap', lineHeight: 1.7 }}>
            {element.content.text}
          </Typography>
        );
      case 'description':
        return (
          <Typography variant="body1" sx={{ mb: 2, whiteSpace: 'pre-wrap', color: 'text.secondary', fontStyle: 'italic' }}>
            {element.content.text}
          </Typography>
        );
      case 'quote':
        return (
          <Box sx={{ 
            mb: 2,
            borderLeft: '4px solid #1976d2', 
            pl: 2, 
            py: 1, 
            bgcolor: '#f8f9fa',
            fontStyle: 'italic'
          }}>
            <Typography variant="body1">
              "{element.content.text}"
            </Typography>
            {element.content.author && (
              <Typography variant="body2" sx={{ mt: 1, textAlign: 'right', fontWeight: 'bold' }}>
                — {element.content.author}
              </Typography>
            )}
          </Box>
        );
      case 'image':
        return (
          <Box sx={{ mb: 2 }}>
            {element.content.src && (
              <img 
                src={element.content.src} 
                alt={element.content.alt} 
                style={{ maxWidth: '100%', height: 'auto' }}
              />
            )}
            {element.content.caption && (
              <Typography variant="caption" display="block" sx={{ mt: 1, fontStyle: 'italic' }}>
                {element.content.caption}
              </Typography>
            )}
          </Box>
        );
      case 'image-with-text':
        return (
          <Box sx={{ mb: 2, display: 'flex', gap: 2, alignItems: 'flex-start', flexDirection: element.content.position === 'bottom' ? 'column' : 'row' }}>
            {element.content.src && (
              <Box sx={{ flex: element.content.position === 'bottom' ? '1 1 auto' : '0 0 50%' }}>
                <img 
                  src={element.content.src} 
                  alt={element.content.alt}
                  style={{ maxWidth: '100%', height: 'auto' }}
                />
              </Box>
            )}
            <Box sx={{ flex: 1 }}>
              <Typography variant="body1">
                {element.content.text}
              </Typography>
            </Box>
          </Box>
        );
      case 'list-bullets':
      case 'list-numbered':
        return (
          <Box component={element.content.ordered ? 'ol' : 'ul'} sx={{ mb: 2, pl: 2 }}>
            {element.content.items.map((item, idx) => (
              <li key={idx}>
                <Typography variant="body1">{item}</Typography>
              </li>
            ))}
          </Box>
        );
      case 'code':
        return (
          <Box sx={{ 
            mb: 2,
            bgcolor: '#f5f5f5', 
            p: 2, 
            borderRadius: 1,
            fontFamily: 'monospace',
            overflow: 'auto'
          }}>
            <pre style={{ margin: 0 }}>
              <code>{element.content.code}</code>
            </pre>
          </Box>
        );
      case 'video':
        return (
          <Box sx={{ mb: 2 }}>
            {element.content.src && (
              <video 
                controls 
                style={{ width: '100%', maxWidth: '100%' }}
                src={element.content.src}
              >
                Votre navigateur ne supporte pas la lecture de vidéos.
              </video>
            )}
            {element.content.title && (
              <Typography variant="h6" sx={{ mt: 1 }}>
                {element.content.title}
              </Typography>
            )}
          </Box>
        );
      case 'separator':
        return (
          <Box sx={{ 
            mb: 2,
            width: '100%', 
            height: element.content.style === 'thick' ? '4px' : '1px', 
            bgcolor: element.content.style === 'dotted' ? 'transparent' : '#ddd',
            borderTop: element.content.style === 'dotted' ? '2px dotted #ddd' : 'none',
            my: 2
          }} />
        );
      case 'button':
        return (
          <Box sx={{ mb: 2 }}>
            <Button 
              variant={element.content.style === 'secondary' ? 'outlined' : 'contained'}
              color={element.content.style === 'danger' ? 'error' : 'primary'}
              href={element.content.url || '#'}
            >
              {element.content.text}
            </Button>
          </Box>
        );
      default:
        return null;
    }
  };

  const handleDeleteArticle = async (id) => {
    try {
      const response = await fetch(`http://localhost:8000/api/articles/${id}`, {
        method: 'DELETE'
      });
      const data = await response.json();
      if (data.success) {
        // Recharger les articles
        fetchArticles();
      } else {
        console.error('Erreur lors de la suppression:', data.error);
      }
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
    }
  };

  const getStatusColor = (statut) => {
    return statut === 'publié' ? 'success' : 'warning';
  };

  const handleToggleStatus = async (article, e) => {
    e.stopPropagation();
    const newStatus = article.statut === 'publié' ? 'brouillon' : 'publié';
    
    try {
      const response = await fetch(`http://localhost:8000/api/articles/${article.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...article,
          statut: newStatus
        })
      });
      
      const data = await response.json();
      if (data.success) {
        fetchArticles(); // Recharger les articles
      } else {
        console.error('Erreur lors de la modification du statut:', data.error);
      }
    } catch (error) {
      console.error('Erreur lors de la modification du statut:', error);
    }
  };

  return (
    <Box sx={{ p: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, color: '#0a2342' }}>
          Gestion des Articles
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => navigate('/articles/create')}
          sx={{
            background: '#0a2342',
            '&:hover': { background: '#16335a' }
          }}
        >
          Nouvel Article
        </Button>
      </Box>

      <Grid container spacing={3}>
        {articles.map((article) => (
          <Grid item xs={12} md={6} lg={4} key={article.id}>
            <Card 
              sx={{ 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column',
                transition: 'all 0.3s ease-in-out',
                cursor: 'pointer',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 12px 24px rgba(0,0,0,0.15)'
                },
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                borderRadius: '12px',
                overflow: 'hidden'
              }}
              onClick={() => navigate(`/articles/${article.id}`)}
            >
              {article.imageCouverture ? (
                <Box
                  sx={{
                    height: 220,
                    backgroundImage: `url(http://localhost:8000/uploads/${article.imageCouverture})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    position: 'relative',
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.1) 100%)'
                    }
                  }}
                >
                  <Chip 
                    label={article.statut} 
                    color={getStatusColor(article.statut)}
                    size="small"
                    onClick={(e) => handleToggleStatus(article, e)}
                    sx={{
                      position: 'absolute',
                      top: 12,
                      right: 12,
                      zIndex: 1,
                      fontWeight: 600,
                      cursor: 'pointer',
                      '&:hover': {
                        transform: 'scale(1.05)',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
                      },
                      transition: 'all 0.2s ease'
                    }}
                  />
                </Box>
              ) : (
                <Box
                  sx={{
                    height: 220,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative'
                  }}
                >
                  <ArticleIcon sx={{ fontSize: 60, color: 'white', opacity: 0.7 }} />
                  <Chip 
                    label={article.statut} 
                    color={getStatusColor(article.statut)}
                    size="small"
                    onClick={(e) => handleToggleStatus(article, e)}
                    sx={{
                      position: 'absolute',
                      top: 12,
                      right: 12,
                      zIndex: 1,
                      fontWeight: 600,
                      cursor: 'pointer',
                      '&:hover': {
                        transform: 'scale(1.05)',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
                      },
                      transition: 'all 0.2s ease'
                    }}
                  />
                </Box>
              )}
              <CardContent sx={{ flexGrow: 1, p: 3 }}>
                <Typography 
                  variant="h6" 
                  sx={{ 
                    fontWeight: 700, 
                    mb: 2,
                    color: '#0a2342',
                    lineHeight: 1.3,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                  }}
                >
                  {article.titre}
                </Typography>
                
                <Typography 
                  variant="body2" 
                  color="text.secondary" 
                  sx={{ 
                    mb: 3,
                    lineHeight: 1.6,
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    minHeight: '4.8em'
                  }}
                >
                  {article.descriptionCourte || 'Aucune description disponible'}
                </Typography>
                
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 'auto' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Avatar 
                      sx={{ 
                        width: 32, 
                        height: 32, 
                        mr: 1.5, 
                        fontSize: '0.9rem',
                        bgcolor: '#0a2342',
                        fontWeight: 600
                      }}
                    >
                      {article.auteur.charAt(0)}
                    </Avatar>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: '#0a2342' }}>
                        {article.auteur}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {article.dateCreation}
                      </Typography>
                    </Box>
                  </Box>
                  
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    <IconButton 
                      size="small" 
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/articles/${article.id}/edit`);
                      }}
                      sx={{ 
                        color: '#0a2342',
                        bgcolor: 'rgba(10, 35, 66, 0.1)',
                        '&:hover': {
                          bgcolor: '#0a2342',
                          color: 'white',
                          transform: 'scale(1.1)'
                        },
                        transition: 'all 0.2s ease'
                      }}
                      title="Modifier"
                  >
                    <EditIcon fontSize="small" />
                  </IconButton>
                    <IconButton 
                      size="small" 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteArticle(article.id);
                      }}
                      sx={{ 
                        color: '#d32f2f',
                        bgcolor: 'rgba(211, 47, 47, 0.1)',
                        '&:hover': {
                          bgcolor: '#d32f2f',
                          color: 'white',
                          transform: 'scale(1.1)'
                        },
                        transition: 'all 0.2s ease'
                      }}
                      title="Supprimer"
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Dialog pour ajouter/modifier un article */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="lg" fullWidth>
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6">
            {editingArticle ? 'Modifier l\'article' : 'Nouvel article'}
          </Typography>
          <Button
            startIcon={previewMode ? <BuildIcon /> : <PreviewIcon />}
            onClick={() => setPreviewMode(!previewMode)}
            variant="outlined"
            size="small"
          >
            {previewMode ? 'Éditer' : 'Aperçu'}
          </Button>
        </DialogTitle>
        <DialogContent>
          {!previewMode ? (
            <Box>
              <Tabs value={currentTab} onChange={(e, newValue) => setCurrentTab(newValue)} sx={{ mb: 3 }}>
                <Tab label="Informations générales" />
                <Tab label="Contenu" />
              </Tabs>
              
              {currentTab === 0 && (
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
                  <TextField
                    label="Titre"
                    fullWidth
                    value={formData.titre}
                    onChange={(e) => setFormData({ ...formData, titre: e.target.value })}
                  />
                  <TextField
                    label="Description courte"
                    fullWidth
                    multiline
                    rows={3}
                    value={formData.descriptionCourte}
                    onChange={(e) => setFormData({ ...formData, descriptionCourte: e.target.value })}
                    helperText="Cette description apparaîtra dans la liste des articles"
                  />
                  <TextField
                    label="Auteur"
                    fullWidth
                    value={formData.auteur}
                    onChange={(e) => setFormData({ ...formData, auteur: e.target.value })}
                  />
                  <TextField
                    label="URL de l'image de couverture"
                    fullWidth
                    value={formData.imageCouverture}
                    onChange={(e) => setFormData({ ...formData, imageCouverture: e.target.value })}
                  />
                  <TextField
                    label="Statut"
                    select
                    fullWidth
                    value={formData.statut}
                    onChange={(e) => setFormData({ ...formData, statut: e.target.value })}
                    SelectProps={{
                      native: true,
                    }}
                  >
                    <option value="brouillon">Brouillon</option>
                    <option value="publié">Publié</option>
                  </TextField>
                </Box>
              )}
              
              {currentTab === 1 && (
                <ContentBuilder
                  initialContent={formData.contentElements}
                  onContentChange={(newContent) => 
                    setFormData({ ...formData, contentElements: newContent })
                  }
                />
              )}
            </Box>
          ) : (
            <Box>
              <Typography variant="h4" gutterBottom>
                {formData.titre || 'Titre de l\'article'}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 1 }}>
                <Avatar sx={{ width: 32, height: 32, bgcolor: '#0a2342' }}>
                  {formData.auteur.charAt(0) || 'A'}
                </Avatar>
                <Typography variant="body2" color="text.secondary">
                  {formData.auteur || 'Auteur'} • {new Date().toLocaleDateString()}
                </Typography>
                <Chip 
                  label={formData.statut || 'brouillon'} 
                  size="small"
                  color={formData.statut === 'publié' ? 'success' : 'default'}
                />
              </Box>
              
              {formData.imageCouverture && (
                <Box sx={{ mb: 3 }}>
                  <img 
                    src={formData.imageCouverture.startsWith('http') ? formData.imageCouverture : `http://localhost:8000/uploads/${formData.imageCouverture}`} 
                    alt={formData.titre}
                    style={{ width: '100%', maxHeight: '300px', objectFit: 'cover', borderRadius: '8px' }}
                  />
                </Box>
              )}
              
              {formData.descriptionCourte && (
                <Typography variant="body1" sx={{ mb: 3, fontStyle: 'italic' }}>
                  {formData.descriptionCourte}
                </Typography>
              )}
              
              {formData.contentElements && formData.contentElements.length > 0 ? (
                formData.contentElements.map((element) => (
                  <Box key={element.id} sx={{ mb: 2 }}>
                    {renderPreviewElement(element)}
                  </Box>
                ))
              ) : (
                <Paper sx={{ p: 3, textAlign: 'center', bgcolor: 'grey.50' }}>
                  <Typography color="text.secondary">
                    Aucun contenu ajouté. Utilisez l'onglet "Contenu" pour ajouter des éléments.
                  </Typography>
                </Paper>
              )}
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Annuler</Button>
          <Button 
            onClick={handleSaveArticle} 
            variant="contained"
            sx={{
              background: '#0a2342',
              '&:hover': { background: '#16335a' }
            }}
          >
            {editingArticle ? 'Modifier' : 'Ajouter'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default ArticlesPage;