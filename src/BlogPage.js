import React, { useEffect, useState } from "react";
import "./App.css";

function BlogPage() {
  const [page, setPage] = useState(null);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const iconeColor = page?.couleurIcone || "#f7b731";

  useEffect(() => {
    // Récupérer les données de la page
    const fetchPageData = fetch("http://localhost:8000/api/page")
      .then((res) => {
        if (!res.ok) throw new Error("Erreur lors du chargement de la page");
        return res.json();
      });

    // Récupérer les articles publiés
    const fetchArticles = fetch("http://localhost:8000/api/articles")
      .then((res) => {
        if (!res.ok) throw new Error("Erreur lors du chargement des articles");
        return res.json();
      })
      .then((data) => {
        // Vérifier si la réponse contient un tableau d'articles
        const articles = data.articles || data;
        // Filtrer uniquement les articles publiés
        return Array.isArray(articles) ? articles.filter(article => article.statut === 'publié') : [];
      });

    // Attendre que les deux requêtes se terminent
    Promise.all([fetchPageData, fetchArticles])
      .then(([pageData, articlesData]) => {
        setPage(pageData);
        setArticles(articlesData);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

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

  // Socials
  const socials = [
    { icon: "fab fa-facebook-f", url: page.lienFacebook },
    { icon: "fab fa-twitter", url: page.lienTwitter },
    { icon: "fab fa-linkedin-in", url: page.lienLinkedin },
    { icon: "fab fa-youtube", url: page.lienYoutube },
  ].filter((s) => s.url);

  return (
    <div
      style={{
        background: page.couleurBackground1 || "#f7f9fb",
        color: page.couleurTexte || "#222",
      }}
    >
      {/* Blog Hero Section */}
      <section
        className="hero"
        id="blog"
        style={{
          background: page.photobackground
            ? `linear-gradient(rgba(10,35,66,1.3), rgba(10,35,66,0.8)), url(http://localhost:8000/uploads/${page.photobackground}) center/cover`
            : "#ffffff",
          color: page.photobackground ? "#ffffff" : "#1e293b",
          padding: "0",
          textAlign: "center",
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div className="container">
          {/* Navigation Menu */}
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
          
          <div style={{
            maxWidth: "600px",
            margin: "0 auto",
          }}>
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
            <h1 style={{
              fontSize: "2.5rem",
              fontWeight: 700,
              marginBottom: "1rem",
              color: "#f7b731",
              letterSpacing: "-0.02em",
            }}>
              Blog & Articles
            </h1>
            <p style={{
              fontSize: "1.1rem",
              color: page.photobackground ? "rgba(255, 255, 255, 0.8)" : "#64748b",
              lineHeight: 1.6,
              marginBottom: "2rem",
            }}>
              Découvrez nos derniers articles, actualités et conseils d'experts.
            </p>
            <p style={{
              fontSize: "1rem",
              color: page.photobackground ? "rgba(255, 255, 255, 0.7)" : "#64748b",
              marginBottom: "2rem",
            }}>
              {articles.length === 0 ? "Aucun article disponible" : articles.length === 1 ? "1 article disponible" : `${articles.length} articles disponibles`}
            </p>
          </div>
        </div>
      </section>

      {/* Blog Articles Section */}
      <section style={{
        background: "#f8fafc",
        padding: "3rem 0",
      }}>
        <div className="container">
          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: "2rem",
            maxWidth: "800px",
            margin: "0 auto",
          }}>
            {/* Articles de blog publiés */}
            {articles.length > 0 ? (
              articles.map((article) => (
                <article
                  key={article.id}
                  style={{
                    background: "#ffffff",
                    borderRadius: "16px",
                    overflow: "hidden",
                    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
                    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                    cursor: "pointer",
                    border: "1px solid rgba(226, 232, 240, 0.6)",
                    backdropFilter: "blur(10px)",
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = "translateY(-8px) scale(1.02)";
                    e.currentTarget.style.boxShadow = "0 12px 40px rgba(0, 0, 0, 0.15)";
                    e.currentTarget.style.borderColor = "rgba(247, 183, 49, 0.3)";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = "translateY(0) scale(1)";
                    e.currentTarget.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.08)";
                    e.currentTarget.style.borderColor = "rgba(226, 232, 240, 0.6)";
                  }}
                  onClick={() => {
                    window.location.href = `/article/${article.id}`;
                  }}
                >
                  {/* Image */}
                  <div style={{
                    width: "100%",
                    height: "240px",
                    background: article.imageCouverture 
                      ? `linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.1)), url(http://localhost:8000/uploads/${article.imageCouverture}) center/cover`
                      : "linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)",
                    position: "relative",
                  }}>
                    {!article.imageCouverture && (
                      <div style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        color: "#94a3b8",
                        fontSize: "3rem",
                      }}>
                        📄
                      </div>
                    )}
                  </div>

                  {/* Contenu */}
                  <div style={{ padding: "2rem" }}>
                    {/* Date */}
                    <div style={{
                      color: "#f7b731",
                      fontSize: "0.875rem",
                      marginBottom: "1rem",
                      fontWeight: 500,
                      letterSpacing: "0.5px",
                      textTransform: "uppercase",
                    }}>
                      {new Date(article.dateCreation).toLocaleDateString('fr-FR', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      })}
                    </div>

                    {/* Titre */}
                    <h3 style={{
                      color: "#1e293b",
                      fontSize: "1.375rem",
                      marginBottom: "1rem",
                      fontWeight: 700,
                      lineHeight: 1.3,
                      letterSpacing: "-0.025em",
                    }}>
                      {article.titre}
                    </h3>

                    {/* Description */}
                    <p style={{
                      color: "#475569",
                      fontSize: "1rem",
                      lineHeight: 1.6,
                      marginBottom: "1.5rem",
                      display: "-webkit-box",
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                      fontWeight: 400,
                      letterSpacing: "0.025em",
                    }}>
                      {article.descriptionCourte || article.description || "Découvrez cet article passionnant..."}
                    </p>


                  </div>
                </article>
              ))
            ) : (
              <div style={{
                gridColumn: "1 / -1",
                textAlign: "center",
                padding: "3rem 2rem",
                color: "#64748b",
              }}>
                <p style={{
                  fontSize: "1.1rem",
                }}>
                  Aucun article publié pour le moment.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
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
              © 2025 | Dial Technologies. Tous droits réservés.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default BlogPage;