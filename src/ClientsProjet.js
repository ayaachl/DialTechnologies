import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Typography,
  Card,
  CardContent,
  Button,
  Avatar,
  Chip,
  Box,
  Container,
  Grid,
  Divider
} from '@mui/material';
import {
  ArrowBack,
  CalendarToday,
  Code,
  Business
} from '@mui/icons-material';
import './App.css';

function ClientsProjet() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [client, setClient] = useState(null);
  const [projets, setProjets] = useState([]);
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [language, setLanguage] = useState('fr');

  // Objet de traductions
  const translations = {
    fr: {
      home: 'Accueil',
      services: 'Services',
      about: 'À propos',
      contact: 'Contact',
      blog: 'Blog',
      login: 'Se connecter',
      back: 'Retour',
      footer: {
        copyright: '© 2024 Tous droits réservés'
      }
    },
    en: {
      home: 'Home',
      services: 'Services',
      about: 'About',
      contact: 'Contact',
      blog: 'Blog',
      login: 'Login',
      back: 'Back',
      footer: {
        copyright: '© 2024 All rights reserved'
      }
    }
  };

  const t = translations[language];

  useEffect(() => {
    const fetchPage = async () => {
      try {
        const response = await fetch(`http://localhost:8000/api/page?lang=${language}`);
        if (!response.ok) throw new Error('Erreur lors du chargement de la page');
        const pageData = await response.json();
        setPage(pageData);
      } catch (err) {
        console.error('Erreur lors du chargement de la page:', err);
      }
    };

    const fetchClient = async () => {
      try {
        const response = await fetch(`http://localhost:8000/api/clients/${id}`);
        if (!response.ok) {
          throw new Error('Client non trouvé');
        }
        const clientData = await response.json();
        setClient(clientData);
      } catch (err) {
        setError(err.message);
      }
    };

    const fetchProjets = async () => {
      try {
        const response = await fetch(`http://localhost:8000/api/clients/${id}/projets`);
        if (!response.ok) {
          throw new Error('Erreur lors du chargement des projets');
        }
        const projetsData = await response.json();
        setProjets(projetsData);
      } catch (err) {
        console.error('Erreur lors du chargement des projets:', err);
        setProjets([]);
      }
    };

    const loadData = async () => {
      setLoading(true);
      await Promise.all([fetchPage(), fetchClient(), fetchProjets()]);
      setLoading(false);
    };

    loadData();
  }, [id, language]);

  const getStatutColor = (statut) => {
    switch (statut?.toLowerCase()) {
      case 'terminé':
      case 'termine':
        return '#4caf50';
      case 'en cours':
        return '#ff9800';
      case 'en attente':
        return '#f44336';
      default:
        return '#9e9e9e';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('fr-FR');
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <Typography>Chargement...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <Typography style={{ color: 'red' }}>{error}</Typography>
      </Box>
    );
  }

  if (!client || !page) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <Typography>Client non trouvé</Typography>
      </Box>
    );
  }

  // Utilitaires dynamiques
  const fontSize = (taille) =>
    taille
      ? {
          fontSize: `${taille.replace("px", "")}${
            taille.includes("px") ? "" : "px"
          }`,
        }
      : {};
  const color = (color) => (color ? { color } : {});
  const bgColor = (color) => (color ? { background: color } : {});

  return (
    <div>
      {/* Hero Section */}
      <section
        className="hero"
        style={{
          background: page.photobackground 
            ? `linear-gradient(rgba(10,35,66,0.9), rgba(10,35,66,0.8)), url('http://localhost:8000/uploads/${page.photobackground}') center/cover`
            : "linear-gradient(rgba(10,35,66,0.9), rgba(10,35,66,0.8)), url('/videos/background.mp4') center/cover",
          color: "#fff",
          padding: "4rem 0 3rem 0",
          textAlign: "center",
          minHeight: "60vh",
          position: "relative"
        }}
      >
        {/* Menu Navigation */}
        <nav style={{
          position: "absolute",
          top: "2rem",
          right: "2rem",
          display: "flex",
          alignItems: "center",
          ...fontSize(page.tailleMenu),
          zIndex: 10
        }}>
          {Array.isArray(page.menu) && page.menu.length > 0 && page.menu.some(item => item && item.trim() !== '') ? (
            page.menu.filter(item => item && item.trim() !== '').map((item, idx) => (
              <a key={idx} href={item.toLowerCase() === "blog" ? "/blog" : item.toLowerCase() === "contact" ? "/#message" : `/#${item.toLowerCase().replace(/ /g, "")}`} style={{
                color: "white",
                textDecoration: "none",
                marginRight: "1.5rem",
                fontWeight: 500,
                transition: "color 0.2s"
              }} onMouseOver={(e) => e.target.style.color = "#f7b731"} onMouseOut={(e) => e.target.style.color = "white"}>
                {item}
              </a>
            ))
          ) : (
            <>
              <a href="/#home" style={{
                color: "white",
                textDecoration: "none",
                marginRight: "1.5rem",
                fontWeight: 500,
                transition: "color 0.2s"
              }} onMouseOver={(e) => e.target.style.color = "#f7b731"} onMouseOut={(e) => e.target.style.color = "white"}>Home</a>
              <a href="/#services" style={{
                color: "white",
                textDecoration: "none",
                marginRight: "1.5rem",
                fontWeight: 500,
                transition: "color 0.2s"
              }} onMouseOver={(e) => e.target.style.color = "#f7b731"} onMouseOut={(e) => e.target.style.color = "white"}>Services</a>
              <a href="/#about" style={{
                color: "white",
                textDecoration: "none",
                marginRight: "1.5rem",
                fontWeight: 500,
                transition: "color 0.2s"
              }} onMouseOver={(e) => e.target.style.color = "#f7b731"} onMouseOut={(e) => e.target.style.color = "white"}>About</a>
              <a href="/#message" style={{
                color: "white",
                textDecoration: "none",
                marginRight: "1.5rem",
                fontWeight: 500,
                transition: "color 0.2s"
              }} onMouseOver={(e) => e.target.style.color = "#f7b731"} onMouseOut={(e) => e.target.style.color = "white"}>Contact</a>
              <a href="/blog" style={{
                color: "white",
                textDecoration: "none",
                marginRight: "1.5rem",
                fontWeight: 500,
                transition: "color 0.2s"
              }} onMouseOver={(e) => e.target.style.color = "#f7b731"} onMouseOut={(e) => e.target.style.color = "white"}>Blog</a>
            </>
          )}

        </nav>
        {/* Logo */}
        {page.logo && (
          <div style={{
            marginBottom: "2rem",
            display: "flex",
            justifyContent: "flex-start",
            position: "absolute",
            top: "2rem",
            left: "2rem",
          }}>
            <img
              src={`http://localhost:8000/uploads/${page.logo}`}
              alt="Logo"
              style={{ 
                height: "60px"
              }}
            />
          </div>
        )}
        
        <div
          className="container"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            height: "100%",
            minHeight: "100vh",
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 2rem"
          }}
        >
          <h1
            style={{
              fontSize: "2.8rem",
              color: "#f7b731",
              fontWeight: 700,
              marginBottom: "0.5rem",
              textShadow: "2px 2px 4px rgba(0,0,0,0.5)",
              textAlign: "center"
            }}
          >
            {client.nom}
          </h1>
          {projets.length > 0 && (
            <h2
              style={{
                fontSize: "1.2rem",
                color: "#ffffff",
                fontWeight: 500,
                marginBottom: "1rem",
                textShadow: "1px 1px 2px rgba(0,0,0,0.5)",
                textAlign: "center"
              }}
            >
              {projets[0].nom}
            </h2>
          )}
          <p
            style={{
              fontSize: "1rem",
              color: "#f4f4f4",
              marginBottom: "2rem",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              justifyContent: "center"
            }}
          >
            <Business sx={{ fontSize: 24 }} />
            {client.secteurActivite}
          </p>
        </div>
      </section>

      {/* Projects Section */}
       <section
         id="projects"
         className="projects"
         style={{ background: "#f8f9fa", padding: "4rem 0" }}
       >
         <div className="container" style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 3rem" }}>

           {projets.length === 0 ? (
             <div
               style={{
                 background: "white",
                 padding: "3rem",
                 borderRadius: "12px",
                 textAlign: "center",
                 boxShadow: "0 4px 20px rgba(0,0,0,0.1)"
               }}
             >
               <h3 style={{ color: "#666", marginBottom: "1rem", fontSize: "1.5rem" }}>
                 Aucun projet disponible
               </h3>
               <p style={{ color: "#999", fontSize: "1rem" }}>
                 Les projets pour ce client seront bientôt disponibles.
               </p>
             </div>
           ) : (
             <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
               {projets.map((projet) => (
                 <div
                   key={projet.id}
                   style={{
                     background: "white",
                     padding: "2rem",
                     borderLeft: "4px solid #f7b731",
                     boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                     borderRadius: "8px"
                   }}
                 >
                   {/* En-tête avec logo et titre */}
                   <div style={{ display: "flex", alignItems: "flex-start", gap: "1.5rem", marginBottom: "1.5rem" }}>
                     {/* Photo du client - taille naturelle */}
                     <div style={{
                       width: "120px",
                       height: "auto",
                       minHeight: "80px",
                       borderRadius: "8px",
                       display: "flex",
                       alignItems: "center",
                       justifyContent: "center",
                       backgroundColor: "#f8f9fa",
                       overflow: "hidden"
                     }}>
                       {(() => {
                          console.log('Client logo:', client?.logo);
                          console.log('Client data:', client);
                          console.log('Image URL:', client?.logo ? `http://localhost:8000/${client.logo}` : 'No logo');
                          
                          if (client && client.logo) {
                            return (
                              <img
                                src={`http://localhost:8000/${client.logo}`}
                                alt={client.nom}
                                style={{
                                  maxWidth: "120px",
                                  maxHeight: "120px",
                                  width: "auto",
                                  height: "auto",
                                  objectFit: "contain"
                                }}
                                onError={(e) => {
                                  console.log('Erreur de chargement image:', client.logo);
                                  console.log('URL complète:', e.target.src);
                                }}
                                onLoad={() => {
                                  console.log('Image chargée avec succès:', client.logo);
                                }}
                              />
                            );
                          } else {
                            return <Business style={{ fontSize: 40, color: "#f7b731" }} />;
                          }
                        })()} 
                     </div>
                     
                     <div style={{ flex: 1 }}>
                       <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
                         <div>
                           <h3 style={{ fontSize: "1.4rem", fontWeight: 600, color: "#0a2342", margin: 0, marginBottom: "0.3rem" }}>
                             {client?.nom || 'Client'}
                           </h3>
                           <p style={{ fontSize: "1rem", color: "#666", margin: 0 }}>
                             {projet.nom}
                           </p>
                         </div>
                         <span
                           style={{
                             background: projet.statut ? getStatutColor(projet.statut) : "#6c757d",
                             color: "white",
                             padding: "0.3rem 0.8rem",
                             borderRadius: "12px",
                             fontSize: "0.8rem",
                             fontWeight: 500,
                           }}
                         >
                           {projet.statut || "Projet non terminé"}
                         </span>
                       </div>
                     </div>
                   </div>
                   
                   {/* Section Besoins */}
                   <div style={{ marginBottom: "1.5rem" }}>
                     <h4 style={{ fontSize: "1.1rem", fontWeight: 600, color: "#0a2342", marginBottom: "0.5rem" }}>
                       Besoins
                     </h4>
                     <p style={{ color: "#666", lineHeight: 1.6, fontSize: "1rem", margin: 0 }}>
                       {projet.description}
                     </p>
                   </div>
                   
                   {/* Section Solution statique */}
                   <div style={{ marginBottom: "1.5rem" }}>
                     <h4 style={{ fontSize: "1.1rem", fontWeight: 600, color: "#0a2342", marginBottom: "0.5rem" }}>
                       Solution
                     </h4>
                     <p style={{ color: "#666", lineHeight: 1.6, fontSize: "1rem", marginBottom: "0.8rem" }}>
                       Nous avons réalisé pour le compte de {client?.nom || 'ce client'} une application mobile:
                     </p>
                     <ul style={{ color: "#666", lineHeight: 1.6, fontSize: "1rem", margin: 0, paddingLeft: "1.2rem" }}>
                       <li>Développement des applications sous Android & iOS & HTML5</li>
                       <li>Design des applications en respectant la charte graphique de {client?.nom || 'ce client'}</li>
                       <li>Développement du backoffice</li>
                     </ul>
                   </div>
                   
                   <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                     <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                       <CalendarToday style={{ fontSize: 16, color: "#f7b731" }} />
                       <span style={{ color: "#666", fontSize: "0.9rem" }}>
                         {projet.dateDebut ? formatDate(projet.dateDebut) : "Date de début non définie"} - {projet.dateFin ? formatDate(projet.dateFin) : "Pas encore terminé"}
                       </span>
                     </div>
                     
                     {projet.technologies && (
                       <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                         <Code style={{ fontSize: 16, color: "#f7b731" }} />
                         <span style={{ color: "#666", fontSize: "0.9rem" }}>
                           {projet.technologies.split(',').map(tech => tech.trim()).join(', ')}
                         </span>
                       </div>
                     )}
                   </div>
                 </div>
               ))}
             </div>
           )}
         </div>
       </section>

      {/* Formulaire Besoin d'un projet similaire */}
      <section
         style={{
           background: "#f8f9fa",
           padding: "4rem 0",
           color: "#333"
         }}
      >
        <div className="container" style={{ maxWidth: "800px", margin: "0 auto", padding: "0 2rem" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2 style={{
              color: '#0a2342',
              fontWeight: 700,
              fontSize: 28,
              marginBottom: 18,
            }}>
              Besoin d'un projet similaire ?
            </h2>
            <p style={{
              color: '#666',
              fontSize: 18,
              marginBottom: 32,
            }}>
               Contactez-nous pour discuter de votre projet et obtenir un devis personnalisé.
             </p>
           </div>
           
           <form style={{
            marginTop: 32,
            background: '#fff',
            borderRadius: 14,
            boxShadow: '0 4px 24px 0 rgba(10,35,66,0.10)',
            padding: 36,
            maxWidth: 480,
            marginLeft: 'auto',
            marginRight: 'auto',
            textAlign: 'left',
            border: '1px solid #e3e8f0',
          }}>
            {/* Champ Nom sans label */}
            <div style={{ marginBottom: 18 }}>
              <input
                type="text"
                required
                placeholder="Nom complet *"
                style={{
                  width: '100%',
                  padding: '13px 16px',
                  borderRadius: 8,
                  border: '1.5px solid #d0d0d0',
                  fontSize: 16,
                  color: '#222',
                  background: '#fff',
                  outline: 'none',
                  boxSizing: 'border-box',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                  marginBottom: 0,
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#2563eb';
                  e.target.style.boxShadow = '0 0 0 2px #2563eb22';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#d0d0d0';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
            {/* Champ Email sans label */}
            <div style={{ marginBottom: 18 }}>
              <input
                type="email"
                required
                placeholder="Email *"
                style={{
                  width: '100%',
                  padding: '13px 16px',
                  borderRadius: 8,
                  border: '1.5px solid #d0d0d0',
                  fontSize: 16,
                  color: '#222',
                  background: '#fff',
                  outline: 'none',
                  boxSizing: 'border-box',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                  marginBottom: 0,
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#2563eb';
                  e.target.style.boxShadow = '0 0 0 2px #2563eb22';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#d0d0d0';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
            {/* Champ Entreprise sans label */}
            <div style={{ marginBottom: 18 }}>
              <input
                type="text"
                placeholder="Entreprise"
                style={{
                  width: '100%',
                  padding: '13px 16px',
                  borderRadius: 8,
                  border: '1.5px solid #d0d0d0',
                  fontSize: 16,
                  color: '#222',
                  background: '#fff',
                  outline: 'none',
                  boxSizing: 'border-box',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                  marginBottom: 0,
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#2563eb';
                  e.target.style.boxShadow = '0 0 0 2px #2563eb22';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#d0d0d0';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
            {/* Champ Message sans label */}
            <div style={{ marginBottom: 18 }}>
              <textarea
                required
                placeholder="Décrivez votre projet *"
                style={{
                  width: '100%',
                  padding: '13px 16px',
                  borderRadius: 8,
                  border: '1.5px solid #d0d0d0',
                  fontSize: 16,
                  color: '#222',
                  background: '#fff',
                  outline: 'none',
                  boxSizing: 'border-box',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                  minHeight: 80,
                  marginBottom: 0,
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#2563eb';
                  e.target.style.boxShadow = '0 0 0 2px #2563eb22';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#d0d0d0';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 16 }}>
              <button
                type="submit"
                style={{
                  background: '#0a2342',
                  color: '#fff',
                  fontWeight: 600,
                  fontSize: 16,
                  padding: '8px 24px',
                  borderRadius: 8,
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                Envoyer ma demande
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Footer avec contact intégré */}
      <footer
        className="footer"
        style={{
          color: "#fff",
          textAlign: "left",
          padding: "3.5rem 0 1.2rem 0",
          marginTop: "2rem",
          fontSize: 15,
          letterSpacing: 0.1,
          fontWeight: 500,
        }}
      >
        <div
          className="container"
          style={{
            maxWidth: 1200,
            margin: "0 auto 0 0",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 24,
          }}
        >
          {page.logo && (
            <div
              style={{
                width: "100%",
                textAlign: "center",
                marginLeft: "auto",
                marginRight: "auto",
              }}
            >
              <img
                src={`http://localhost:8000/uploads/${page.logo}`}
                alt="Logo Omnitech"
                style={{
                  maxWidth: 220,
                  maxHeight: 120,
                  display: "inline-block",
                  margin: "0 auto 10px auto",
                }}
              />
            </div>
          )}
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "flex-start",
              gap: 400,
              flexWrap: "wrap",
              width: "100%",
            }}
          >
            <div style={{ minWidth: 260, textAlign: "left" }}>
              <h2
                style={{
                  fontSize: 22,
                  color: "#fff",
                  fontWeight: 700,
                  marginBottom: 8,
                }}
              >
                {page.contactTitre}
              </h2>
              <p style={{ fontSize: 16, color: "#e3e8f0", marginBottom: 12 }}>
                {page.contactDescription}
              </p>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  marginTop: "1.2rem",
                  fontSize: 15,
                  color: "#fff",
                }}
              >
                <li style={{ marginBottom: "1rem" }}>
                  <i
                    className="fas fa-envelope"
                    style={{ color: "#f7b731", marginRight: 8 }}
                  ></i>{" "}
                  {page.contactGmail}
                </li>
                <li style={{ marginBottom: "1rem" }}>
                  <i
                    className="fas fa-phone"
                    style={{ color: "#f7b731", marginRight: 8 }}
                  ></i>{" "}
                  {page.contactTel}
                </li>
                <li style={{ marginBottom: "1rem" }}>
                  <i
                    className="fas fa-map-marker-alt"
                    style={{ color: "#f7b731", marginRight: 8 }}
                  ></i>{" "}
                  {page.contactAdresse}
                </li>
              </ul>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                gap: 22,
                alignItems: "center",
                marginTop: 32,
              }}
            >
              {page.lienFacebook && (
                <a
                  href={page.lienFacebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#fff", fontSize: 28, opacity: 0.85 }}
                  aria-label="Facebook"
                  onMouseOver={(e) => (e.currentTarget.style.color = "#f7b731")}
                  onMouseOut={(e) => (e.currentTarget.style.color = "#fff")}
                >
                  <i className="fab fa-facebook-f"></i>
                </a>
              )}
              {page.lienTwitter && (
                <a
                  href={page.lienTwitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#fff", fontSize: 28, opacity: 0.85 }}
                  aria-label="Twitter"
                  onMouseOver={(e) => (e.currentTarget.style.color = "#f7b731")}
                  onMouseOut={(e) => (e.currentTarget.style.color = "#fff")}
                >
                  <i className="fab fa-twitter"></i>
                </a>
              )}
              {page.lienLinkedin && (
                <a
                  href={page.lienLinkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#fff", fontSize: 28, opacity: 0.85 }}
                  aria-label="LinkedIn"
                  onMouseOver={(e) => (e.currentTarget.style.color = "#f7b731")}
                  onMouseOut={(e) => (e.currentTarget.style.color = "#fff")}
                >
                  <i className="fab fa-linkedin-in"></i>
                </a>
              )}
              {page.lienYoutube && (
                <a
                  href={page.lienYoutube}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#fff", fontSize: 28, opacity: 0.85 }}
                  aria-label="YouTube"
                  onMouseOver={(e) => (e.currentTarget.style.color = "#f7b731")}
                  onMouseOut={(e) => (e.currentTarget.style.color = "#fff")}
                >
                  <i className="fab fa-youtube"></i>
                </a>
              )}
            </div>
          </div>
          <div
            style={{
              width: "100%",
              marginTop: 32,
              borderTop: "1.5px solid #444",
              paddingTop: 18,
            }}
          >
            <p
              style={{
                margin: 0,
                opacity: 0.92,
                fontSize: 14,
                textAlign: "center",
              }}
            >
              © 2025 | Dial Technologies. Tous droits réservés.
            </p>
          </div>
        </div>
      </footer>
     </div>
  );
}

export default ClientsProjet;