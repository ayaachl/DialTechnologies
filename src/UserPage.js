import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

function UserPage() {
  const navigate = useNavigate();
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [services, setServices] = useState([]);
  const [collaborateurs, setCollaborateurs] = useState([]);
  const [stats, setStats] = useState(null);
  const [projets, setProjets] = useState([]);
  const [clients, setClients] = useState([]);

  // Tooltip state for client logos
  const [tooltip, setTooltip] = useState({ show: false, text: "", x: 0, y: 0 });
  const gridRef = useRef(null);

  // Ajout des états pour le formulaire de prise de rendez-vous
  const [showMeetingForm, setShowMeetingForm] = useState(false);
  const [meetingForm, setMeetingForm] = useState({
    nom: "",
    email: "",
    objet: "",
    message: "",
  });
  const [meetingFormSent, setMeetingFormSent] = useState(false);
  // Ajout d'un état pour le message de confirmation temporaire
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [language, setLanguage] = useState('fr'); // État pour gérer la langue

  // Objet de traductions
  const translations = {
    fr: {
      home: 'Accueil',
      services: 'Services',
      about: 'À propos',
      contact: 'Contact',
      blog: 'Blog',
      login: 'Se connecter',
      ctaButton: 'Prêt à concrétiser votre projet ?',
      noServices: 'Aucun service à afficher.',
      stats: {
        rewards: 'Récompenses',
        completedProjects: 'Projets terminés',
        collaborators: 'Collaborateurs',
        clients: 'Clients'
      },
      clients: {
        title: 'Nos Clients',
        noClients: 'Aucun client à afficher.'
      },
      contact: {
        title: 'Contactez-nous',
        name: 'Nom',
        email: 'Email',
        subject: 'Objet',
        message: 'Message',
        send: 'Envoyer',
        meetingButton: 'Prendre rendez-vous',
        meetingTitle: 'Prendre rendez-vous',
        close: 'Fermer',
        cancel: 'Annuler',
        success: 'Message envoyé avec succès !',
        error: 'Erreur',
        connectionError: 'Erreur de connexion'
      },
      footer: {
        copyright: '© 2025 | Dial Technologies. Tous droits réservés.'
      }
    },
    en: {
      home: 'Home',
      services: 'Services',
      about: 'About',
      contact: 'Contact',
      blog: 'Blog',
      login: 'Login',
      ctaButton: 'Ready to bring your project to life?',
      noServices: 'No services to display.',
      stats: {
        rewards: 'Awards',
        completedProjects: 'Completed Projects',
        collaborators: 'Collaborators',
        clients: 'Clients'
      },
      clients: {
        title: 'Our Clients',
        noClients: 'No clients to display.'
      },
      contact: {
        title: 'Contact Us',
        name: 'Name',
        email: 'Email',
        subject: 'Subject',
        message: 'Message',
        send: 'Send',
        meetingButton: 'Schedule a meeting',
        meetingTitle: 'Schedule a Meeting',
        close: 'Close',
        cancel: 'Cancel',
        success: 'Message sent successfully!',
        error: 'Error',
        connectionError: 'Connection error'
      },
      footer: {
        copyright: '© 2025 | Dial Technologies. All rights reserved.'
      }
    }
  };

  const t = translations[language]; // Fonction helper pour les traductions

  useEffect(() => {
    fetch(`http://localhost:8000/api/page?lang=${language}`)
      .then((res) => {
        if (!res.ok) throw new Error("Erreur lors du chargement de la page");
        return res.json();
      })
      .then((data) => {
        setPage(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
    // Charger les services dynamiquement
    fetch(`http://localhost:8000/api/services?lang=${language}`)
      .then((res) => res.json())
      .then((data) => setServices(data));
    // Charger les stats
    fetch("http://localhost:8000/api/stats")
      .then((res) => res.json())
      .then((data) => setStats(data));
    // Charger les projets pour filtrer les terminés
    fetch("http://localhost:8000/api/projets")
      .then((res) => res.json())
      .then((data) => setProjets(data));
    fetch("http://localhost:8000/api/clients")
      .then((res) => res.json())
      .then((data) => setClients(data));
    // Charger les collaborateurs dynamiquement
    fetch("http://localhost:8000/api/collaborateurs")
      .then((res) => res.json())
      .then((data) => setCollaborateurs(data));
  }, [language]);

  if (loading) return <div>Chargement...</div>;
  if (error) return <div style={{ color: "red" }}>{error}</div>;
  if (!page) return null;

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
  const iconeColor = page.couleurIcone || "#f7b731";

  // Socials
  const socials = [
    { icon: "fab fa-facebook-f", url: page.lienFacebook },
    { icon: "fab fa-twitter", url: page.lienTwitter },
    { icon: "fab fa-linkedin-in", url: page.lienLinkedin },
    { icon: "fab fa-youtube", url: page.lienYoutube },
  ].filter((s) => s.url);

  const projetsTermines = projets.filter(
    (p) => p.statut && p.statut.toLowerCase() === "terminé"
  );

  return (
    <div
      style={{
        background: page.couleurBackground1 || "#f7f9fb",
        color: page.couleurTexte || "#222",
      }}
    >
      {/* Header */}
      <header
        className="header"
        style={{
          background: "transparent",
          boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
          marginTop: 0,
        }}
      >
        <div className="container header-flex">
          <div
            className="logo"
            style={{ ...fontSize(page.tailleLogo), marginTop: -10 }}
          >
            {page.logo && (
              <img
                src={`http://localhost:8000/uploads/${page.logo}`}
                alt="Logo"
                style={{ height: 60, verticalAlign: "middle", marginRight: 8 }}
              />
            )}
          </div>
          <nav style={{...fontSize(page.tailleMenu), display: 'flex', alignItems: 'center'}}>
            {Array.isArray(page.menu) && page.menu.length > 0 && page.menu.some(item => item && item.trim() !== '') ? (
              page.menu.filter(item => item && item.trim() !== '').map((item, idx) => (
                <a key={idx} href={item.toLowerCase() === "blog" ? "/blog" : `#${item.toLowerCase().replace(/ /g, "")}`}>
                  {item}
                </a>
              ))
            ) : (
              <>
                <a href="#home">{t.home}</a>
                <a href="#services">{t.services}</a>
                <a href="#about">{t.about}</a>
                <a href="#contact">{t.contact}</a>
                <a href="/blog">{t.blog}</a>
              </>
            )}
            <button
              onClick={() => setLanguage(language === 'fr' ? 'en' : 'fr')}
              style={{
                marginLeft: 16,
                background: "transparent",
                color: "#0a2342",
                fontWeight: 600,
                fontSize: 14,
                padding: "6px 12px",
                borderRadius: 6,
                border: "2px solid #0a2342",
                cursor: "pointer",
                transition: "all 0.2s",
                display: "flex",
                alignItems: "center",
                gap: "4px"
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = "#0a2342";
                e.currentTarget.style.color = "#fff";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "#0a2342";
              }}
              title={language === 'fr' ? 'Switch to English' : 'Passer au français'}
            >
              🌐 {language === 'fr' ? 'EN' : 'FR'}
            </button>
            <button
              onClick={() => (window.location.href = "/login/admin")}
              style={{
                marginLeft: 16,
                background: "#0a2342",
                color: "#fff",
                fontWeight: 600,
                fontSize: 16,
                padding: "7px 22px",
                borderRadius: 8,
                border: "none",
                cursor: "pointer",
                boxShadow: "0 2px 8px 0 rgba(10,35,66,0.10)",
                transition: "background 0.2s",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.background = "#f7b731")
              }
              onMouseOut={(e) => (e.currentTarget.style.background = "#0a2342")}
            >
              {language === 'fr' ? 'Se connecter' : 'Login'}
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section
        className="hero"
        id="home"
        style={{
          ...bgColor(page.couleurBackground1),
          background: page.photobackground
            ? `linear-gradient(rgba(10,35,66,1.3), rgba(10,35,66,0.8)), url(http://localhost:8000/uploads/${page.photobackground}) center/cover`
            : undefined,
          color: page.couleurTitre || "#fff",
          padding: "4rem 0 3rem 0",
          textAlign: "center",
          height: "101vh",
          marginTop: -97,
        }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            height: "100%",
            minHeight: "400px",
          }}
        >
          <h1
            style={{
              ...fontSize(page.tailleTitreSection1),
              ...color("#f7b731"),
              fontWeight: 700,
            }}
          >
            {page.titreSection1}
          </h1>
          <p
            style={{
              ...fontSize(page.tailleDescriptionSection1),
              ...color("#f4f4f4"),
            }}
          >
            {page.descriptionSection1}
          </p>
          <a
            href="#contact"
            className="cta-btn"
            style={{
              background: "#e5e7eb",
              color: "#1a2235",
              fontSize: "1rem",
              padding: "0.4rem 1rem",
              borderRadius: 10,
              minWidth: 0,
              height: "auto",
            }}
          >
            {t.ctaButton}
          </a>
        </div>
      </section>

      {/* Services Section */}
      <section
        id="services"
        className="services"
        style={{ ...bgColor(page.couleurBackground3), padding: "3rem 0" }}
      >
        <div className="container">
          <h2
            style={{
              ...fontSize(page.tailleTitreApropos),
              ...color(page.couleurTitre),
              textAlign: "center",
              fontWeight: 700,
            }}
          >
            {page.titreService}
          </h2>
          <p
            style={{
              textAlign: "center",
              maxWidth: 600,
              margin: "0 auto 0",
              ...fontSize(page.tailleDescriptionApropos),
              ...color(page.couleurDescription),
            }}
          >
            {page.descriptionService}
          </p>
          <div
            className="services-list"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "2rem",
              justifyContent: "center",
              marginTop: "2rem",
              ...fontSize(page.tailleCardsService),
            }}
          >
            {services.length === 0 && (
              <div style={{ color: "#888", fontStyle: "italic" }}>
                {t.noServices}
              </div>
            )}
            {services.map((service) => (
              <div
                className="service-card"
                key={service.id}
                style={{
                  background: "#fff",
                  borderRadius: 10,
                  boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                  padding: 20,
                  minWidth: 200,
                  maxWidth: 220,
                  textAlign: "center",
                  height: "43vh",
                }}
              >
                {service.icone && (
                  <i
                    className={service.icone}
                    style={{
                      color: iconeColor,
                      fontSize: "1.8rem",
                      marginBottom: "1rem",
                    }}
                  ></i>
                )}
                <h3
                  style={{
                    margin: "1rem 0 0.5rem 0",
                    color: page.couleurTitre || "#0a2342",
                    ...fontSize(page.tailleCardsService),
                  }}
                >
                  {service.nom}
                </h3>
                <p
                  style={{
                    color: page.couleurDescription || "#555",
                    ...fontSize(page.tailleCardsService),
                  }}
                >
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Background Section */}
      <section
        id="video-bg"
        style={{
          position: "relative",
          width: "100%",
          minHeight: "60vh",
          overflow: "hidden",
          background: "#000",
          margin: 0,
          padding: 0,
        }}
      >
        {/* Vidéo en background */}
        <video
          src="/videos/1055599905070948.mp4"
          autoPlay
          loop
          muted
          playsInline
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 1,
            pointerEvents: "none",
          }}
        />
        {/* Overlay blanc transparent exactement sur la vidéo */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(10, 35, 66, 0.71)",
            zIndex: 2,
            pointerEvents: "none",
          }}
        />
        {/* Contenu par-dessus */}
        <div
          style={{
            position: "relative",
            zIndex: 3,
            width: "100%",
            height: "100%",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            textShadow: "0 2px 8px #000",
            pointerEvents: "auto",
            padding: 0,
          }}
        >
          <h2 style={{ fontSize: page.tailleTitreApropos }}>
            {page.factsTitre || "Nos chiffres clés"}
          </h2>
          <p
            style={{
              maxWidth: 700,
              textAlign: "center",
              fontSize: page.tailleDescriptionApropos,
              marginBottom: 24,
              color: "#e3e8f0",
            }}
          >
            {page.factsDescription || ""}
          </p>
          <div style={{ display: "flex", gap: 100, marginTop: 24 }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <i
                className="fas fa-trophy"
                style={{ fontSize: 36, marginBottom: 8, color: "#fff" }}
              ></i>
              <span
                style={{
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: 16,
                  marginBottom: 16,
                }}
              >
                {t.stats.rewards}
              </span>
              <span
                style={{
                  fontWeight: 700,
                  fontSize: 28,
                  color: "#fff",
                  marginTop: -8,
                }}
              >
                {stats?.totalRecompenses ?? "-"}
              </span>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <i
                className="fas fa-tasks"
                style={{ fontSize: 36, marginBottom: 8, color: "#fff" }}
              ></i>
              <span
                style={{
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: 16,
                  marginBottom: 16,
                }}
              >
                {t.stats.completedProjects}
              </span>
              <span
                style={{
                  fontWeight: 700,
                  fontSize: 28,
                  color: "#fff",
                  marginTop: -8,
                }}
              >
                {projetsTermines.length}
              </span>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <i
                className="fas fa-users"
                style={{ fontSize: 36, marginBottom: 8, color: "#fff" }}
              ></i>
              <span
                style={{
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: 16,
                  marginBottom: 16,
                }}
              >
                {t.stats.collaborators}
              </span>
              <span
                style={{
                  fontWeight: 700,
                  fontSize: 28,
                  color: "#fff",
                  marginTop: -8,
                }}
              >
                {stats?.totalCollaborateurs ?? "-"}
              </span>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <i
                className="fas fa-user-tie"
                style={{ fontSize: 36, marginBottom: 8, color: "#fff" }}
              ></i>
              <span
                style={{
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: 16,
                  marginBottom: 16,
                }}
              >
                {t.stats.clients}
              </span>
              <span
                style={{
                  fontWeight: 700,
                  fontSize: 28,
                  color: "#fff",
                  marginTop: -8,
                }}
              >
                {stats?.totalClients ?? "-"}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section
        id="clients"
        style={{ background: "#f5f7fa", padding: "3rem 0" }}
      >
        <div className="container">
          <h2
            style={{
              textAlign: "center",
              ...color(page.couleurTitre),
              fontWeight: 700,
              fontSize: page.tailleTitreApropos,
              marginBottom: 12,
            }}
          >
            {t.clients.title}
          </h2>
          <p
            style={{
              textAlign: "center",
              ...color(page.couleurDescription),
              fontSize: page.tailleDescriptionApropos,
              marginBottom: 36,
            }}
          >
            {page.clientsDescription || ""}
          </p>
          <div
            ref={gridRef}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(5, 1fr)",
              gap: 56,
              alignItems: "center",
              justifyItems: "center",
              padding: "0 2vw",
              marginTop: 24,
              marginBottom: 24,
              position: "relative",
            }}
          >
            {clients.length === 0 && (
              <div
                style={{
                  color: "#888",
                  fontStyle: "italic",
                  gridColumn: "1/-1",
                }}
              >
                {t.clients.noClients}
              </div>
            )}
            {clients.map(
              (client) =>
                client.logo && (
                  <img
                    key={client.id}
                    src={`http://localhost:8000${client.logo}`}
                    alt={client.nom}
                    style={{
                      width: "100%",
                      maxWidth: "100%",
                      height: 180,
                      objectFit: "contain",
                      filter: "grayscale(1) brightness(0.92)",
                      transition: "filter 0.4s, transform 0.4s",
                      cursor: "pointer",
                      background: "transparent",
                      borderRadius: 0,
                    }}
                    onClick={() => navigate(`/clientsprojet/${client.id}`)}
                    onMouseOver={(e) => {
                      e.currentTarget.style.filter =
                        "grayscale(0) brightness(1)";
                      e.currentTarget.style.transform = "scale(1.12)";
                      const rect = e.currentTarget.getBoundingClientRect();
                      const gridRect = gridRef.current?.getBoundingClientRect();
                      setTooltip({
                        show: true,
                        text: client.nom,
                        x: rect.left - (gridRect?.left || 0) + rect.width / 2,
                        y: rect.top - (gridRect?.top || 0) - 12,
                      });
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.filter =
                        "grayscale(1) brightness(0.92)";
                      e.currentTarget.style.transform = "none";
                      setTooltip((t) => ({ ...t, show: false }));
                    }}
                    onFocus={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const gridRect = gridRef.current?.getBoundingClientRect();
                      setTooltip({
                        show: true,
                        text: client.nom,
                        x: rect.left - (gridRect?.left || 0) + rect.width / 2,
                        y: rect.top - (gridRect?.top || 0) - 12,
                      });
                    }}
                    onBlur={() => setTooltip((t) => ({ ...t, show: false }))}
                    tabIndex={0}
                    aria-label={client.nom}
                  />
                )
            )}
            {/* Tooltip for client logo */}
            {tooltip.show && (
              <div
                style={{
                  position: "absolute",
                  left: tooltip.x,
                  top: tooltip.y,
                  transform: "translate(-50%, -100%)",
                  background: "rgba(10,35,66,0.97)",
                  color: "#fff",
                  padding: "7px 18px",
                  borderRadius: 8,
                  fontSize: 15,
                  fontWeight: 500,
                  pointerEvents: "none",
                  whiteSpace: "nowrap",
                  boxShadow: "0 2px 8px 0 rgba(10,35,66,0.13)",
                  opacity: 1,
                  zIndex: 10,
                  transition: "opacity 0.18s",
                }}
              >
                {tooltip.text}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="about"
        style={{
          ...bgColor(page.couleurBackground1),
          padding: "3rem 0",
          height: "90vh",
        }}
      >
        <div
          className="container about-flex"
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "center",
            gap: "2rem",
            flexWrap: "wrap",
          }}
        >
          <div
            className="about-text"
            style={{ flex: "1 1 320px", minWidth: 280 }}
          >
            <h2
              style={{
                ...fontSize(page.tailleTitreApropos),
                ...color(page.couleurTitre),
                fontWeight: 700,
              }}
            >
              {page.aproposTitre}
            </h2>
            <p
              style={{
                ...fontSize(page.tailleDescriptionApropos),
                ...color(page.couleurDescription),
              }}
            >
              {page.descriptionApropos}
            </p>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                marginTop: "1.5rem",
                ...fontSize(page.tailleCardsClients),
              }}
            >
              {page.avantage1 && (
                <li>
                  <i
                    className="fas fa-check-circle"
                    style={{ color: iconeColor, marginRight: 8 }}
                  ></i>{" "}
                  {page.avantage1}
                </li>
              )}
              {page.avantage2 && (
                <li>
                  <i
                    className="fas fa-check-circle"
                    style={{ color: iconeColor, marginRight: 8 }}
                  ></i>{" "}
                  {page.avantage2}
                </li>
              )}
              {page.avantage3 && (
                <li>
                  <i
                    className="fas fa-check-circle"
                    style={{ color: iconeColor, marginRight: 8 }}
                  ></i>{" "}
                  {page.avantage3}
                </li>
              )}
            </ul>
          </div>
          <div
            className="about-img"
            style={{
              flex: "1 1 320px",
              minWidth: 220,
              textAlign: "center",
              alignSelf: "flex-start",
              marginTop: 0,
            }}
          >
            {page.imageApropos && <img src={`http://localhost:8000/uploads/${page.imageApropos}`} alt="About" style={{ maxWidth: 320, width: '100%', borderRadius: 16, boxShadow: '0 2px 12px rgba(0,0,0,0.07)' }} />}
          </div>
        </div>
      </section>

      {/* Message Section */}
      <section
        id="message"
        style={{ background: "#f5f7fa", padding: "3rem 0" }}
      >
        <div
          className="container"
          style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}
        >
          <h2
            style={{
              color: page.couleurTitre,
              fontWeight: 700,
              fontSize: page.tailleTitreMessage || 28,
              marginBottom: 18,
            }}
          >
            {page.messageTitre || "Un message pour vous"}
          </h2>
          <p
            style={{
              color: page.couleurDescription,
              fontSize: page.tailleDescriptionMessage || 18,
              marginBottom: 32,
            }}
          >
            {page.messageDescription || ""}
          </p>
          {!showMeetingForm && (
            <button
              style={{
                display: "inline-block",
                background: "#0a2342",
                color: "#fff",
                fontWeight: 600,
                fontSize: 18,
                padding: "8px 27px",
                borderRadius: 8,
                textDecoration: "none",
                boxShadow: "0 2px 8px 0 rgba(10,35,66,0.10)",
                transition: "background 0.2s",
                border: "none",
                cursor: "pointer",
              }}
              onClick={() => {
                setShowMeetingForm(true);
                setMeetingFormSent(false);
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.background = "#f7b731")
              }
              onMouseOut={(e) => (e.currentTarget.style.background = "#0a2342")}
            >
              {t.contact.meetingButton}
            </button>
          )}
          {showMeetingForm && !showConfirmation && (
            <form
              style={{
                marginTop: 32,
                background: "#fff",
                borderRadius: 14,
                boxShadow: "0 4px 24px 0 rgba(10,35,66,0.10)",
                padding: 36,
                maxWidth: 480,
                marginLeft: "auto",
                marginRight: "auto",
                textAlign: "left",
                border: "1px solid #e3e8f0",
              }}
              onSubmit={async (e) => {
                e.preventDefault();
                setMeetingFormSent(false);
                try {
                  const res = await fetch(
                    "http://localhost:8000/api/demande-contact",
                    {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        nomRaisonSociale: meetingForm.nom,
                        email: meetingForm.email,
                        objet: meetingForm.objet,
                        message: meetingForm.message,
                      }),
                    }
                  );
                  if (res.ok) {
                    setMeetingFormSent(true);
                    setMeetingForm({
                      nom: "",
                      email: "",
                      objet: "",
                      message: "",
                    });
                    setShowMeetingForm(false);
                    setShowConfirmation(true);
                    setTimeout(() => setShowConfirmation(false), 5000);
                  } else {
                    const err = await res.json();
                    alert(t.contact.error + ": " + (err.error || res.statusText));
                  }
                } catch (err) {
                  alert(t.contact.connectionError);
                }
              }}
            >
              {/* Champ Nom ou raison sociale sans label */}
              <div style={{ marginBottom: 18 }}>
                <input
                  type="text"
                  value={meetingForm.nom}
                  onChange={(e) =>
                    setMeetingForm((f) => ({ ...f, nom: e.target.value }))
                  }
                  required
                  placeholder={t.contact.name}
                  style={{
                    width: "100%",
                    padding: "13px 16px",
                    borderRadius: 8,
                    border: "1.5px solid #d0d0d0",
                    fontSize: 16,
                    color: "#222",
                    background: "#fff",
                    outline: "none",
                    boxSizing: "border-box",
                    transition: "border-color 0.2s, box-shadow 0.2s",
                    marginBottom: 0,
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#2563eb";
                    e.target.style.boxShadow = "0 0 0 2px #2563eb22";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "#d0d0d0";
                    e.target.style.boxShadow = "none";
                  }}
                />
              </div>
              {/* Champ Email sans label */}
              <div style={{ marginBottom: 18 }}>
                <input
                  type="email"
                  value={meetingForm.email}
                  onChange={(e) =>
                    setMeetingForm((f) => ({ ...f, email: e.target.value }))
                  }
                  required
                  placeholder={t.contact.email}
                  style={{
                    width: "100%",
                    padding: "13px 16px",
                    borderRadius: 8,
                    border: "1.5px solid #d0d0d0",
                    fontSize: 16,
                    color: "#222",
                    background: "#fff",
                    outline: "none",
                    boxSizing: "border-box",
                    transition: "border-color 0.2s, box-shadow 0.2s",
                    marginBottom: 0,
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#2563eb";
                    e.target.style.boxShadow = "0 0 0 2px #2563eb22";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "#d0d0d0";
                    e.target.style.boxShadow = "none";
                  }}
                />
              </div>
              {/* Champ Objet sans label */}
              <div style={{ marginBottom: 18 }}>
                <input
                  type="text"
                  value={meetingForm.objet}
                  onChange={(e) =>
                    setMeetingForm((f) => ({ ...f, objet: e.target.value }))
                  }
                  required
                  placeholder={t.contact.subject}
                  style={{
                    width: "100%",
                    padding: "13px 16px",
                    borderRadius: 8,
                    border: "1.5px solid #d0d0d0",
                    fontSize: 16,
                    color: "#222",
                    background: "#fff",
                    outline: "none",
                    boxSizing: "border-box",
                    transition: "border-color 0.2s, box-shadow 0.2s",
                    marginBottom: 0,
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#2563eb";
                    e.target.style.boxShadow = "0 0 0 2px #2563eb22";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "#d0d0d0";
                    e.target.style.boxShadow = "none";
                  }}
                />
              </div>
              {/* Champ Message sans label */}
              <div style={{ marginBottom: 18 }}>
                <textarea
                  value={meetingForm.message}
                  onChange={(e) =>
                    setMeetingForm((f) => ({ ...f, message: e.target.value }))
                  }
                  required
                  placeholder={t.contact.message}
                  style={{
                    width: "100%",
                    padding: "13px 16px",
                    borderRadius: 8,
                    border: "1.5px solid #d0d0d0",
                    fontSize: 16,
                    color: "#222",
                    background: "#fff",
                    outline: "none",
                    boxSizing: "border-box",
                    transition: "border-color 0.2s, box-shadow 0.2s",
                    minHeight: 80,
                    marginBottom: 0,
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#2563eb";
                    e.target.style.boxShadow = "0 0 0 2px #2563eb22";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "#d0d0d0";
                    e.target.style.boxShadow = "none";
                  }}
                />
              </div>
              <div
                style={{ display: "flex", justifyContent: "center", gap: 16 }}
              >
                <button
                  type="submit"
                  style={{
                    background: "#0a2342",
                    color: "#fff",
                    fontWeight: 600,
                    fontSize: 16,
                    padding: "8px 24px",
                    borderRadius: 8,
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  {t.contact.send}
                </button>
                <button
                  type="button"
                  onClick={() => setShowMeetingForm(false)}
                  style={{
                    background: "#e3e8f0",
                    color: "#0a2342",
                    fontWeight: 600,
                    fontSize: 16,
                    padding: "8px 24px",
                    borderRadius: 8,
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  {t.contact.cancel}
                </button>
              </div>
              {meetingFormSent && (
                <div
                  style={{
                    marginTop: 18,
                    color: "green",
                    fontWeight: 500,
                    textAlign: "center",
                  }}
                >
                  {t.contact.success}
                </div>
              )}
            </form>
          )}
          {showConfirmation && (
            <div
              style={{
                marginTop: 32,
                textAlign: "center",
                color: "#217a3c",
                fontWeight: 600,
                fontSize: 18,
                transition: "opacity 0.5s",
              }}
            >
              Nous allons vous contacter au plus tôt possible. Merci pour votre
              message !
            </div>
          )}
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
                    style={{ color: iconeColor, marginRight: 8 }}
                  ></i>{" "}
                  {page.contactGmail}
                </li>
                <li style={{ marginBottom: "1rem" }}>
                  <i
                    className="fas fa-phone"
                    style={{ color: iconeColor, marginRight: 8 }}
                  ></i>{" "}
                  {page.contactTel}
                </li>
                <li style={{ marginBottom: "1rem" }}>
                  <i
                    className="fas fa-map-marker-alt"
                    style={{ color: iconeColor, marginRight: 8 }}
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
              {t.footer.copyright}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default UserPage;
