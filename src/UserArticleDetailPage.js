import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AppBar, Toolbar, IconButton, Box, Typography } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import './App.css';

function UserArticleDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [page, setPage] = useState(null);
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
    }
  };

  // Charger les données de la page pour le logo
  const fetchPage = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/page?lang=fr');
      if (!response.ok) throw new Error('Erreur lors du chargement de la page');
      const data = await response.json();
      setPage(data);
    } catch (error) {
      console.error('Erreur lors du chargement des données de la page:', error);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      await Promise.all([fetchArticle(), fetchPage()]);
      setLoading(false);
    };
    loadData();
  }, [id]);

  const renderContentElement = (element, index) => {
    switch (element.type) {
      case 'title-h1':
        return (
          <h1 key={index} style={{ fontWeight: 'bold', marginBottom: '1.5rem', fontSize: '2.5rem', color: '#1a1a1a' }}>
            {element.content.text}
          </h1>
        );
      case 'title-h2':
        return (
          <h2 key={index} style={{ fontWeight: 'bold', marginBottom: '1rem', fontSize: '2rem', color: '#1a1a1a' }}>
            {element.content.text}
          </h2>
        );
      case 'title-h3':
        return (
          <h3 key={index} style={{ fontWeight: 'bold', marginBottom: '1rem', fontSize: '1.5rem', color: '#1a1a1a' }}>
            {element.content.text}
          </h3>
        );
      case 'title-h4':
        return (
          <h4 key={index} style={{ fontWeight: 'bold', marginBottom: '1rem', fontSize: '1.25rem', color: '#1a1a1a' }}>
            {element.content.text}
          </h4>
        );
      case 'paragraph':
        return (
          <p key={index} style={{ marginBottom: '1rem', lineHeight: 1.7, color: '#333' }}>
            {element.content.text}
          </p>
        );
      case 'description':
        return (
          <p key={index} style={{ marginBottom: '1rem', lineHeight: 1.7, color: '#666', fontStyle: 'italic' }}>
            {element.content.text}
          </p>
        );
      case 'image':
        return (
          <div key={index} style={{ marginBottom: '2rem', textAlign: 'center' }}>
            {element.content.src ? (
              <div>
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
                  <p style={{ display: 'block', marginTop: '0.5rem', fontStyle: 'italic', color: '#666', fontSize: '0.9rem' }}>
                    {element.content.caption}
                  </p>
                )}
              </div>
            ) : (
              <div style={{ padding: '2rem', backgroundColor: '#f5f5f5', border: '2px dashed #ccc', borderRadius: '8px' }}>
                <p style={{ color: '#666', margin: 0 }}>
                  Image non disponible
                </p>
              </div>
            )}
          </div>
        );
      case 'image-with-text':
        return (
          <div key={index} style={{ 
            display: 'flex', 
            gap: '1rem', 
            alignItems: 'flex-start', 
            flexDirection: element.content.position === 'bottom' ? 'column' : 'row', 
            marginBottom: '2rem' 
          }}>
            {element.content.src ? (
              <div style={{ flex: element.content.position === 'bottom' ? '1 1 auto' : '0 0 50%' }}>
                <img 
                  src={element.content.src} 
                  alt={element.content.alt || 'Image'}
                  style={{ maxWidth: '100%', height: 'auto', borderRadius: '8px' }}
                />
              </div>
            ) : (
              <div style={{ 
                padding: '1rem', 
                backgroundColor: '#f5f5f5', 
                border: '2px dashed #ccc', 
                textAlign: 'center', 
                flex: '0 0 50%',
                borderRadius: '8px'
              }}>
                <p style={{ color: '#666', margin: 0, fontSize: '0.9rem' }}>
                  Image non disponible
                </p>
              </div>
            )}
            <div style={{ flex: 1 }}>
              <p style={{ margin: 0, lineHeight: 1.7, color: '#333' }}>
                {element.content.text}
              </p>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
        <p>Chargement...</p>
      </div>
    );
  }

  if (!article) {
    return (
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
        <h2 style={{ color: 'red', textAlign: 'center' }}>
          Article non trouvé
        </h2>
      </div>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      {/* Header avec logo et menu */}
      <AppBar position="fixed" color="primary" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={() => navigate('/blog')}
            sx={{ mr: 2 }}
          >
            <ArrowBackIcon />
          </IconButton>
          {page && page.logo ? (
             <img
               src={`http://localhost:8000/uploads/${page.logo}`}
               alt="Logo"
               style={{ maxHeight: 48, display: "block", margin: "0 auto" }}
               onError={(e) => {
                 e.target.style.display = "none";
               }}
             />
           ) : (
             <img
               src="/logo_68761985a3ca0.png"
               alt="Logo Omnitech"
               style={{ maxHeight: 48, display: "block", margin: "0 auto" }}
               onError={(e) => {
                 e.target.style.display = "none";
               }}
             />
           )}
        </Toolbar>
      </AppBar>

      {/* Contenu principal */}
      <Box component="main" sx={{
        maxWidth: '800px',
        margin: '0 auto',
        padding: '2rem',
        paddingTop: '5rem' // Compenser le header fixe
      }}>
        {/* Image de couverture */}
        {article.imageCouverture && (
          <Box sx={{
            width: '100%',
            height: '400px',
            backgroundImage: `url(http://localhost:8000/uploads/${article.imageCouverture})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            borderRadius: '12px',
            marginBottom: '2rem',
            boxShadow: '0 8px 24px rgba(0,0,0,0.1)'
          }} />
        )}

        {/* Article */}
        <article style={{
          background: '#fff',
          borderRadius: '12px',
          padding: '3rem',
          boxShadow: '0 4px 16px rgba(0,0,0,0.05)'
        }}>
          {/* Titre */}
          <h1 style={{
            fontSize: '2.5rem',
            fontWeight: '700',
            color: '#1a1a1a',
            marginBottom: '1rem',
            lineHeight: '1.2'
          }}>
            {article.titre}
          </h1>

          {/* Métadonnées */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '2rem',
            marginBottom: '2rem',
            paddingBottom: '1rem',
            borderBottom: '1px solid #e5e5e5',
            color: '#666',
            fontSize: '0.9rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>👤</span>
              <span>{article.auteur || 'Auteur inconnu'}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>📅</span>
              <span>
                {new Date(article.dateCreation).toLocaleDateString('fr-FR', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </span>
            </div>
          </div>

          {/* Description courte */}
          {article.descriptionCourte && (
            <div style={{
              fontSize: '1.2rem',
              color: '#555',
              fontStyle: 'italic',
              marginBottom: '2rem',
              padding: '1rem',
              background: '#f8f9fa',
              borderRadius: '8px',
              borderLeft: '4px solid #0a2342'
            }}>
              {article.descriptionCourte}
            </div>
          )}

          {/* Contenu de l'article */}
          <div style={{
            fontSize: '1.1rem',
            lineHeight: '1.7',
            color: '#333'
          }}>
            {article.contentElements && article.contentElements.length > 0 ? (
              <div>
                {article.contentElements.map((element, index) => 
                  renderContentElement(element, index)
                )}
              </div>
            ) : (
              <p>{article.description || 'Contenu de l\'article non disponible.'}</p>
            )}
          </div>
        </article>
      </Box>
    </Box>
  );
}

export default UserArticleDetailPage;