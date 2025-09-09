import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  TextField,
  Paper,
  Tabs,
  Tab,
  Grid,
  Card,
  CardContent,
  IconButton,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Save as SaveIcon,
  Preview as PreviewIcon,
  Build as BuildIcon,
} from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import ContentBuilder from './ContentBuilder';

function CreateArticlePage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const [formData, setFormData] = useState({
    titre: '',
    descriptionCourte: '',
    auteur: 'Admin', // Valeur par défaut
    imageCouverture: '',
    imageFile: null,
    statut: 'brouillon',
    contentElements: []
  });
  const [currentTab, setCurrentTab] = useState(0);
  const [previewMode, setPreviewMode] = useState(false);
  const [loading, setLoading] = useState(false);

  // Charger l'article en mode édition
  useEffect(() => {
    if (isEditMode) {
      const fetchArticle = async () => {
        setLoading(true);
        try {
          const response = await fetch(`http://localhost:8000/api/articles/${id}`);
          const data = await response.json();
          if (data.success) {
            setFormData({
              titre: data.article.titre || '',
              descriptionCourte: data.article.descriptionCourte || '',
              auteur: data.article.auteur || 'Admin',
              imageCouverture: data.article.imageCouverture || '',
              imageFile: null,
              statut: data.article.statut || 'brouillon',
              contentElements: data.article.contentElements || []
            });
          } else {
            console.error('Erreur lors du chargement de l\'article:', data.message);
          }
        } catch (error) {
          console.error('Erreur lors du chargement de l\'article:', error);
        } finally {
          setLoading(false);
        }
      };
      fetchArticle();
    }
  }, [id, isEditMode]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setFormData(prev => ({
        ...prev,
        imageFile: file,
        imageCouverture: imageUrl
      }));
    }
  };

  const handleContentChange = (newContent) => {
    setFormData(prev => ({
      ...prev,
      contentElements: newContent
    }));
  };

  const handleSaveArticle = async () => {
    try {
      setLoading(true);
      
      let imageCouvertureUrl = formData.imageCouverture;
      
      // Si un nouveau fichier image a été sélectionné, l'uploader d'abord
      if (formData.imageFile) {
        const formDataUpload = new FormData();
        formDataUpload.append('image', formData.imageFile);
        
        const uploadResponse = await fetch('http://localhost:8000/api/upload', {
          method: 'POST',
          body: formDataUpload
        });
        
        const uploadData = await uploadResponse.json();
        if (uploadData.success) {
          imageCouvertureUrl = uploadData.filename;
        } else {
          throw new Error('Erreur lors de l\'upload de l\'image: ' + uploadData.message);
        }
      }
      
      const url = isEditMode 
        ? `http://localhost:8000/api/articles/${id}`
        : 'http://localhost:8000/api/articles';
      
      const response = await fetch(url, {
        method: isEditMode ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          titre: formData.titre,
          descriptionCourte: formData.descriptionCourte,
          auteur: formData.auteur,
          imageCouverture: imageCouvertureUrl,
          statut: formData.statut,
          contentElements: formData.contentElements
        })
      });
      
      const data = await response.json();
      if (data.success) {
        alert(isEditMode ? 'Article modifié avec succès!' : 'Article créé avec succès!');
        navigate('/articles');
      } else {
        alert('Erreur lors de la sauvegarde: ' + data.message);
      }
    } catch (error) {
      alert('Erreur lors de la sauvegarde: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const renderPreviewElement = (element) => {
    switch (element.type) {
      case 'title-h1':
        return <Typography variant="h3" sx={{ mb: 2, fontWeight: 'bold' }}>{element.content.text}</Typography>;
      case 'title-h2':
        return <Typography variant="h4" sx={{ mb: 2, fontWeight: 'bold' }}>{element.content.text}</Typography>;
      case 'title-h3':
        return <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold' }}>{element.content.text}</Typography>;
      case 'title-h4':
        return <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>{element.content.text}</Typography>;
      case 'paragraph':
        return <Typography variant="body1" sx={{ mb: 2, lineHeight: 1.7 }}>{element.content.text}</Typography>;
      case 'description':
        return <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary', fontStyle: 'italic' }}>{element.content.text}</Typography>;
      case 'quote':
        return (
          <Box sx={{ 
            borderLeft: '4px solid #1976d2', 
            pl: 2, 
            py: 1, 
            mb: 2, 
            bgcolor: '#f5f5f5',
            fontStyle: 'italic'
          }}>
            <Typography variant="body1">{element.content.text}</Typography>
            {element.content.author && (
              <Typography variant="caption" sx={{ display: 'block', mt: 1, textAlign: 'right' }}>
                — {element.content.author}
              </Typography>
            )}
          </Box>
        );
      case 'image-with-text':
        return (
          <Box sx={{ mb: 3 }}>
            {element.content.src && (
              <img 
                src={element.content.src} 
                alt={element.content.caption || 'Image'} 
                style={{ width: '100%', height: 'auto', marginBottom: '8px' }}
              />
            )}
            {element.content.caption && (
              <Typography variant="caption" sx={{ display: 'block', textAlign: 'center', color: 'text.secondary' }}>
                {element.content.caption}
              </Typography>
            )}
          </Box>
        );
      case 'image':
        return (
          <Box sx={{ mb: 3, textAlign: 'center' }}>
            {element.content.src && (
              <img 
                src={element.content.src} 
                alt={element.content.caption || 'Image'} 
                style={{ maxWidth: '100%', height: 'auto' }}
              />
            )}
            {element.content.caption && (
              <Typography variant="caption" sx={{ display: 'block', mt: 1, color: 'text.secondary' }}>
                {element.content.caption}
              </Typography>
            )}
          </Box>
        );
      case 'bulleted-list':
        return (
          <Box component="ul" sx={{ mb: 2, pl: 3 }}>
            {element.content.items.map((item, index) => (
              <Typography component="li" key={index} variant="body1" sx={{ mb: 0.5 }}>
                {item}
              </Typography>
            ))}
          </Box>
        );
      case 'numbered-list':
        return (
          <Box component="ol" sx={{ mb: 2, pl: 3 }}>
            {element.content.items.map((item, index) => (
              <Typography component="li" key={index} variant="body1" sx={{ mb: 0.5 }}>
                {item}
              </Typography>
            ))}
          </Box>
        );
      case 'separator':
        return <Box sx={{ borderBottom: '1px solid #e0e0e0', my: 3 }} />;
      case 'button':
        return (
          <Box sx={{ mb: 2, textAlign: element.content.alignment || 'left' }}>
            <Button
              variant={element.content.variant || 'contained'}
              color={element.content.color || 'primary'}
              href={element.content.link}
              target={element.content.openInNewTab ? '_blank' : '_self'}
            >
              {element.content.text}
            </Button>
          </Box>
        );
      default:
        return null;
    }
  };

  return (
    <Box sx={{ bgcolor: 'white', minHeight: '100vh' }}>
      {/* Header */}
      <Box sx={{ 
        display: 'flex', 
        alignItems: 'center', 
        p: 2,
        borderBottom: '1px solid #f0f0f0'
      }}>
        <Button 
          onClick={() => navigate('/articles')}
          sx={{ 
            mr: 2,
            color: '#666',
            '&:hover': {
              bgcolor: '#f5f5f5'
            }
          }}
        >
          <ArrowBackIcon sx={{ mr: 1 }} />
          Retour
        </Button>
        <Typography 
          variant="h5" 
          sx={{ 
            flexGrow: 1, 
            fontWeight: 600,
            color: '#333'
          }}
        >
          {isEditMode ? 'Modifier l\'article' : 'Créer un nouvel article'}
        </Typography>
        <Button
          variant="contained"
          onClick={handleSaveArticle}
          sx={{
            bgcolor: '#007bff',
            '&:hover': {
              bgcolor: '#0056b3'
            },
            textTransform: 'none',
            px: 3
          }}
        >
          Sauvegarder
        </Button>
      </Box>

      <Box sx={{ maxWidth: '800px', margin: '0 auto', p: 3 }}>



        {/* Tabs */}
        <Box sx={{ mb: 3 }}>
          <Tabs 
            value={currentTab} 
            onChange={(e, newValue) => setCurrentTab(newValue)}
            sx={{ 
              borderBottom: 1, 
              borderColor: '#e0e0e0',
              '& .MuiTab-root': {
                fontWeight: 500,
                textTransform: 'none',
                fontSize: '0.95rem',
                minHeight: 48,
                color: '#666',
                '&.Mui-selected': {
                  color: '#007bff'
                }
              },
              '& .MuiTabs-indicator': {
                backgroundColor: '#007bff',
                height: 2
              }
            }}
          >
            <Tab label="Informations générales" />
            <Tab label="Contenu" />
            <Tab label="Aperçu" />
          </Tabs>
        </Box>

        {/* Tab Content */}
        {currentTab === 0 && (
          <Box sx={{ mb: 4 }}>
            <Typography 
              variant="h6" 
              sx={{ 
                mb: 3, 
                color: '#333', 
                fontWeight: 600
              }}
            >
              Informations de l'article
            </Typography>
            <Box sx={{ mb: 3 }}>
              <Typography variant="body2" sx={{ mb: 1, fontWeight: 500, color: '#555' }}>
                Titre de l'article *
              </Typography>
              <TextField
                name="titre"
                value={formData.titre}
                onChange={handleInputChange}
                required
                placeholder="Saisissez le titre de votre article..."
                fullWidth
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 1,
                    '& fieldset': {
                      borderColor: '#e0e0e0'
                    },
                    '&:hover fieldset': {
                      borderColor: '#007bff'
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#007bff'
                    }
                  }
                }}
              />
            </Box>
            
            <Box sx={{ mb: 3 }}>
              <Typography variant="body2" sx={{ mb: 1, fontWeight: 500, color: '#555' }}>
                Auteur
              </Typography>
              <TextField
                name="auteur"
                value={formData.auteur}
                onChange={handleInputChange}
                disabled
                fullWidth
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 1
                  }
                }}
              />
            </Box>
            
            <Box sx={{ mb: 3 }}>
              <Typography variant="body2" sx={{ mb: 1, fontWeight: 500, color: '#555' }}>
                Image de couverture
              </Typography>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #e0e0e0',
                  borderRadius: '4px'
                }}
              />
              {formData.imageCouverture && (
                <Box sx={{ mt: 2 }}>
                  <img 
                    src={formData.imageCouverture} 
                    alt="Aperçu" 
                    style={{
                      width: '100%',
                      maxHeight: '200px',
                      objectFit: 'cover',
                      borderRadius: '4px'
                    }}
                  />
                </Box>
              )}
            </Box>
            
            <Box sx={{ mb: 3 }}>
              <Typography variant="body2" sx={{ mb: 1, fontWeight: 500, color: '#555' }}>
                Description courte
              </Typography>
              <TextField
                name="descriptionCourte"
                value={formData.descriptionCourte}
                onChange={handleInputChange}
                multiline
                rows={3}
                placeholder="Saisissez une description courte de votre article..."
                fullWidth
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 1,
                    '& fieldset': {
                      borderColor: '#e0e0e0'
                    },
                    '&:hover fieldset': {
                      borderColor: '#007bff'
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#007bff'
                    }
                  }
                }}
              />
            </Box>
          </Box>
        )}

        {currentTab === 1 && (
          <Box sx={{ mb: 4 }}>
            <ContentBuilder 
              initialContent={formData.contentElements}
              onContentChange={handleContentChange}
            />
          </Box>
        )}

        {currentTab === 2 && (
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" sx={{ mb: 3, fontWeight: 600, color: '#333' }}>
              Aperçu de l'article
            </Typography>
            
            {/* Article Header */}
            {formData.imageCouverture && (
              <Box sx={{
                width: '100%',
                height: '250px',
                backgroundImage: `url(${formData.imageCouverture})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                borderRadius: 1,
                mb: 3
              }} />
            )}
            
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 2, color: '#333' }}>
              {formData.titre || 'Titre de l\'article'}
            </Typography>
            
            <Typography variant="body2" sx={{ color: '#666', mb: 1 }}>
              Par {formData.auteur} • {new Date().toLocaleDateString('fr-FR')}
            </Typography>
            
            {formData.descriptionCourte && (
              <Typography variant="body1" sx={{ mb: 4, color: '#555', fontStyle: 'italic' }}>
                {formData.descriptionCourte}
              </Typography>
            )}
            
            {/* Article Content */}
            <Box sx={{ '& > *': { mb: 2 } }}>
              {formData.contentElements && formData.contentElements.length > 0 ? (
                formData.contentElements.map((element, index) => (
                  <Box key={index}>
                    {renderPreviewElement(element)}
                  </Box>
                ))
              ) : (
                <Typography variant="body1" sx={{ color: '#999', fontStyle: 'italic' }}>
                  Aucun contenu ajouté. Utilisez l'onglet "Contenu" pour ajouter des éléments.
                </Typography>
              )}
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  );
}

export default CreateArticlePage;