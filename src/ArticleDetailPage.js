import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Chip,
  Avatar,
  Paper,
  Container,
  Divider,
  IconButton
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Edit as EditIcon,
  Person as PersonIcon,
  AccessTime as AccessTimeIcon,
  Share as ShareIcon,
  Bookmark as BookmarkIcon
} from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';

function ArticleDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  // Charger l'article depuis la base de données
  const fetchArticle = async () => {
    try {
      const response = await fetch(`http://localhost:8000/api/articles/${id}`);
      const data = await response.json();
      if (data.success) {
        setArticle(data.article);
      } else {
        console.error('Erreur lors du chargement de l\'article:', data.error);
      }
    } catch (error) {
      console.error('Erreur lors du chargement de l\'article:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticle();
  }, [id]);

  const getStatusColor = (statut) => {
    switch (statut) {
      case 'publié': return 'success';
      case 'brouillon': return 'warning';
      case 'archivé': return 'default';
      default: return 'default';
    }
  };

  const renderContentElement = (element, index) => {
    switch (element.type) {
      case 'title-h1':
        return (
          <Typography key={index} variant="h1" sx={{ fontWeight: 'bold', mb: 3, fontSize: '2.5rem' }}>
            {element.content.text}
          </Typography>
        );
      case 'title-h2':
        return (
          <Typography key={index} variant="h2" sx={{ fontWeight: 'bold', mb: 2, fontSize: '2rem' }}>
            {element.content.text}
          </Typography>
        );
      case 'title-h3':
        return (
          <Typography key={index} variant="h3" sx={{ fontWeight: 'bold', mb: 2, fontSize: '1.5rem' }}>
            {element.content.text}
          </Typography>
        );
      case 'title-h4':
        return (
          <Typography key={index} variant="h4" sx={{ fontWeight: 'bold', mb: 2, fontSize: '1.25rem' }}>
            {element.content.text}
          </Typography>
        );
      case 'paragraph':
        return (
          <Typography key={index} variant="body1" sx={{ mb: 2, lineHeight: 1.7 }}>
            {element.content.text}
          </Typography>
        );
      case 'description':
        return (
          <Typography key={index} variant="body1" sx={{ mb: 2, lineHeight: 1.7, color: 'text.secondary', fontStyle: 'italic' }}>
            {element.content.text}
          </Typography>
        );
      case 'image':
        return (
          <Box key={index} sx={{ mb: 3, textAlign: 'center' }}>
            {element.content.src ? (
              <Box>
                <img 
                  src={element.content.src} 
                  alt={element.content.alt || 'Image'}
                  style={{ 
                    maxWidth: '100%', 
                    height: 'auto',
                    borderRadius: '8px',
                    boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
                  }} 
                />
                {element.content.caption && (
                  <Typography variant="caption" sx={{ display: 'block', mt: 1, fontStyle: 'italic', color: 'text.secondary' }}>
                    {element.content.caption}
                  </Typography>
                )}
              </Box>
            ) : (
              <Paper sx={{ p: 4, bgcolor: 'grey.50', border: '2px dashed grey' }}>
                <Typography variant="body2" color="text.secondary">
                  Image non disponible
                </Typography>
              </Paper>
            )}
          </Box>
        );
      case 'image-with-text':
        return (
          <Box key={index} sx={{ display: 'flex', gap: 2, alignItems: 'flex-start', flexDirection: element.content.position === 'bottom' ? 'column' : 'row', mb: 3 }}>
            {element.content.src ? (
              <Box sx={{ flex: element.content.position === 'bottom' ? '1 1 auto' : '0 0 50%' }}>
                <img 
                  src={element.content.src} 
                  alt={element.content.alt || 'Image'}
                  style={{ maxWidth: '100%', height: 'auto', borderRadius: '8px' }}
                />
              </Box>
            ) : (
              <Paper sx={{ p: 2, bgcolor: 'grey.50', border: '2px dashed grey', textAlign: 'center', flex: '0 0 50%' }}>
                <Typography variant="body2" color="text.secondary">
                  Image non disponible
                </Typography>
              </Paper>
            )}
            <Box sx={{ flex: 1 }}>
              <Typography variant="body1">
                {element.content.text}
              </Typography>
            </Box>
          </Box>
        );
      case 'video':
        return (
          <Box key={index} sx={{ mb: 3 }}>
            {element.content.src ? (
              <video controls={true} style={{ width: '100%', maxWidth: '100%', borderRadius: '8px' }}>
                <source src={element.content.src} />
                Votre navigateur ne supporte pas la lecture vidéo.
              </video>
            ) : (
              <Paper sx={{ p: 4, bgcolor: 'grey.50', border: '2px dashed grey', textAlign: 'center' }}>
                <Typography variant="body2" color="text.secondary">
                  Vidéo non disponible
                </Typography>
              </Paper>
            )}
          </Box>
        );
      case 'list-bullets':
      case 'list-numbered':
        const ListComponent = element.content.ordered ? 'ol' : 'ul';
        return (
          <Box key={index} component={ListComponent} sx={{ mb: 2, pl: 3 }}>
            {element.content.items.map((item, itemIndex) => (
              <li key={itemIndex} style={{ marginBottom: '8px' }}>
                <Typography variant="body1">{item}</Typography>
              </li>
            ))}
          </Box>
        );
      case 'quote':
        return (
          <Box key={index} sx={{ 
            borderLeft: '4px solid', 
            borderColor: 'primary.main',
            pl: 2, 
            py: 1, 
            mb: 2,
            bgcolor: 'grey.50',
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
      case 'code':
        return (
          <Paper key={index} sx={{ p: 2, mb: 2, bgcolor: 'grey.900', color: 'white', fontFamily: 'monospace' }}>
            <Typography variant="caption" sx={{ color: 'grey.400', mb: 1, display: 'block' }}>
              {element.content.language}
            </Typography>
            <pre style={{ margin: 0, whiteSpace: 'pre-wrap', fontFamily: 'inherit' }}>
              {element.content.code}
            </pre>
          </Paper>
        );
      case 'separator':
        return (
          <Divider key={index} sx={{ my: 3 }} />
        );
      case 'button':
        return (
          <Box key={index} sx={{ mb: 2 }}>
            <Button 
              variant={element.content.style === 'secondary' ? 'outlined' : 'contained'}
              color={element.content.style === 'danger' ? 'error' : 'primary'}
              href={element.content.url || '#'}
              {...(element.content.url && {
                target: '_blank',
                rel: 'noopener noreferrer'
              })}
            >
              {element.content.text}
            </Button>
          </Box>
        );
      default:
        return (
          <Typography key={index} variant="body2" color="error">
            Élément non reconnu: {element.type}
          </Typography>
        );
    }
  };

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Typography>Chargement...</Typography>
      </Container>
    );
  }

  if (!article) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Typography variant="h4" color="error">Article non trouvé</Typography>
        <Button 
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/articles')}
          sx={{ mt: 2 }}
        >
          Retour aux articles
        </Button>
      </Container>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'white' }}>
      {/* Simple Header */}
      <Box sx={{ 
        py: 3,
        borderBottom: '1px solid #f0f0f0'
      }}>
        <Container maxWidth="md">
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center'
          }}>
            <Button 
              startIcon={<ArrowBackIcon />}
              onClick={() => navigate('/articles')}
              sx={{
                color: '#666',
                textTransform: 'none',
                '&:hover': {
                  bgcolor: 'transparent',
                  color: '#000'
                }
              }}
            >
              Retour
            </Button>
            
            <Button 
              startIcon={<EditIcon />}
              onClick={() => navigate(`/articles/${id}/edit`)}
              variant="text"
              sx={{
                color: '#666',
                textTransform: 'none',
                '&:hover': {
                  bgcolor: 'transparent',
                  color: '#000'
                }
              }}
            >
              Modifier
            </Button>
          </Box>
        </Container>
      </Box>



      {/* Article Content */}
      <Container maxWidth="md" sx={{ py: 4 }}>
        {/* Simple Article Header */}
        <Box sx={{ mb: 5 }}>
          <Typography 
            variant="h3" 
            component="h1" 
            sx={{ 
              fontWeight: 700, 
              mb: 3,
              color: '#000',
              lineHeight: 1.2,
              fontSize: { xs: '1.75rem', md: '2.5rem' }
            }}
          >
            {article.titre}
          </Typography>
          
          {/* Simple meta info */}
          <Box sx={{ 
            display: 'flex', 
            alignItems: 'center',
            gap: 2,
            color: '#666',
            fontSize: '0.875rem',
            mb: 4
          }}>
            <Typography variant="body2">
              Par {article.auteur}
            </Typography>
            <Typography variant="body2">•</Typography>
            <Typography variant="body2">
              {new Date(article.dateCreation).toLocaleDateString('fr-FR')}
            </Typography>
            {article.statut && (
              <>
                <Typography variant="body2">•</Typography>
                <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>
                  {article.statut}
                </Typography>
              </>
            )}
          </Box>
          
          {/* Description courte */}
          {article.descriptionCourte && (
            <Typography 
              variant="body1" 
              sx={{ 
                color: '#666',
                lineHeight: 1.6,
                mb: 4,
                fontSize: '1.125rem'
              }}
            >
              {article.descriptionCourte}
            </Typography>
          )}
        </Box>

        {/* Simple Image */}
        {article.imageCouverture && (
          <Box sx={{ mb: 5 }}>
            <img 
              src={article.imageCouverture.startsWith('http') ? article.imageCouverture : `http://localhost:8000/uploads/${article.imageCouverture}`} 
              alt={article.titre}
              style={{ 
                width: '100%', 
                height: 'auto',
                maxHeight: '400px',
                objectFit: 'cover'
              }}
            />
          </Box>
        )}

        {/* Simple Content */}
        {article.contentElements && article.contentElements.length > 0 && (
          <Box sx={{ 
            '& > *': { mb: 3 },
            '& p': {
              fontSize: '1.125rem',
              lineHeight: 1.7,
              color: '#333',
              mb: 2
            },
            '& h1, & h2, & h3, & h4': {
              color: '#000',
              fontWeight: 600,
              mt: 4,
              mb: 2
            },
            '& h1': { fontSize: '2rem' },
            '& h2': { fontSize: '1.75rem' },
            '& h3': { fontSize: '1.5rem' },
            '& h4': { fontSize: '1.25rem' },
            '& img': {
              width: '100%',
              height: 'auto',
              mb: 2
            },
            '& blockquote': {
              borderLeft: '3px solid #ddd',
              pl: 3,
              py: 1,
              fontStyle: 'italic',
              color: '#666',
              mb: 2
            },
            '& pre': {
              bgcolor: '#f5f5f5',
              color: '#333',
              p: 2,
              overflow: 'auto',
              fontSize: '0.875rem',
              mb: 2
            },
            '& ul, & ol': {
              pl: 3,
              '& li': {
                mb: 0.5,
                fontSize: '1.125rem',
                lineHeight: 1.6,
                color: '#333'
              }
            }
          }}>
            {article.contentElements.map((element, index) => 
              renderContentElement(element, index)
            )}
          </Box>
        )}
      </Container>
    </Box>
  );
}

export default ArticleDetailPage;