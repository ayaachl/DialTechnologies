import React, { useEffect, useState } from "react";
import { Container, Typography, Button, Snackbar, Alert } from "@mui/material";
import { useNavigate } from "react-router-dom";

const PAGE_FIELDS = [
  "photobackground",
  "logo",
  "taille_logo",
  "menu",
  "taille_menu",
  "titre_section1",
  "taille_titre_section1",
  "description_section1",
  "taille_description_section1",
  "titre_service",
  "taille_titre_service",
  "description_service",
  "taille_description_service",
  "taille_cards_service",
  "facts_titre",
  "taille_titre_facts",
  "facts_description",
  "taille_description_facts",
  "taille_cards_facts",
  "clients_titre",
  "taille_titre_clients",
  "clients_description",
  "taille_description_clients",
  "taille_cards_clients",
  "apropos_titre",
  "taille_titre_apropos",
  "description_apropos",
  "taille_description_apropos",
  "avantage1",
  "avantage2",
  "avantage3",
  "image_apropos",
  "message_titre",
  "taille_titre_message",
  "message_description",
  "taille_description_message",
  "contact_titre",
  "taille_titre_contact",
  "contact_description",
  "contact_gmail",
  "contact_tel",
  "contact_adresse",
  "lien_facebook",
  "lien_twitter",
  "lien_linkedin",
  "lien_youtube",
  "description_reserved",
  "couleur_background1",
  "couleur_background2",
  "couleur_background3",
  "couleur_titre",
  "couleur_description",
  "couleur_texte",
  "couleur_icone",
];

const API_TO_FORM_KEYS = {
  logo: "logo",
  photoBackground: "photobackground",
  tailleLogo: "taille_logo",
  menu: "menu",
  tailleMenu: "taille_menu",
  titreSection1: "titre_section1",
  tailleTitreSection1: "taille_titre_section1",
  descriptionSection1: "description_section1",
  tailleDescriptionSection1: "taille_description_section1",
  titreService: "titre_service",
  tailleTitreService: "taille_titre_service",
  descriptionService: "description_service",
  tailleDescriptionService: "taille_description_service",
  tailleCardsService: "taille_cards_service",
  factsTitre: "facts_titre",
  tailleTitreFacts: "taille_titre_facts",
  factsDescription: "facts_description",
  tailleDescriptionFacts: "taille_description_facts",
  tailleCardsFacts: "taille_cards_facts",
  clientsTitre: "clients_titre",
  tailleTitreClients: "taille_titre_clients",
  clientsDescription: "clients_description",
  tailleDescriptionClients: "taille_description_clients",
  tailleCardsClients: "taille_cards_clients",
  aproposTitre: "apropos_titre",
  tailleTitreApropos: "taille_titre_apropos",
  descriptionApropos: "description_apropos",
  tailleDescriptionApropos: "taille_description_apropos",
  avantage1: "avantage1",
  avantage2: "avantage2",
  avantage3: "avantage3",
  imageApropos: "image_apropos",
  messageTitre: "message_titre",
  tailleTitreMessage: "taille_titre_message",
  messageDescription: "message_description",
  tailleDescriptionMessage: "taille_description_message",
  contactTitre: "contact_titre",
  tailleTitreContact: "taille_titre_contact",
  contactDescription: "contact_description",
  contactGmail: "contact_gmail",
  contactTel: "contact_tel",
  contactAdresse: "contact_adresse",
  lienFacebook: "lien_facebook",
  lienTwitter: "lien_twitter",
  lienLinkedin: "lien_linkedin",
  lienYoutube: "lien_youtube",
  descriptionReserved: "description_reserved",
  couleurBackground1: "couleur_background1",
  couleurBackground2: "couleur_background2",
  couleurBackground3: "couleur_background3",
  couleurTitre: "couleur_titre",
  couleurDescription: "couleur_description",
  couleurTexte: "couleur_texte",
  couleurIcone: "couleur_icone",
};

function getLabel(key) {
  return key
    .replace(/_/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/^./, (str) => str.toUpperCase());
}

function camelToSnake(str) {
  return str.replace(/([A-Z])/g, "_$1").toLowerCase();
}

function extractNumber(val) {
  if (typeof val === "number") return val;
  if (typeof val === "string") {
    const match = val.match(/\d+/);
    return match ? Number(match[0]) : "";
  }
  return "";
}

function chunkArray(array, size) {
  const result = [];
  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }
  return result;
}

function PageAcceuil() {
  const [form, setForm] = useState(() => {
    const initial = {};
    PAGE_FIELDS.forEach((f) => (initial[f] = ""));
    initial.logo = null;
    initial.logoUrl = "";
    initial.photobackground = null;
    initial.photobackgroundUrl = "";
    initial.image_apropos = null;
    initial.imageAproposUrl = "";
    return initial;
  });
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const navigate = useNavigate();
  const adminSurnom = localStorage.getItem("adminSurnom") || "";

  useEffect(() => {
    fetch("http://localhost:8000/api/page")
      .then((res) => res.json())
      .then((data) => {
        console.log("DATA API:", data);
        const filled = { ...form };
        Object.entries(API_TO_FORM_KEYS).forEach(([apiKey, formKey]) => {
          if (["logo", "photobackground", "image_apropos"].includes(formKey)) {
            filled[formKey] = null;
          } else if (formKey.startsWith("taille")) {
            filled[formKey] = extractNumber(data[apiKey]);
          } else {
            filled[formKey] =
              data[apiKey] !== null && data[apiKey] !== undefined
                ? data[apiKey]
                : "";
          }
        });
        filled.logoUrl = data.logo || "";
        filled.photobackgroundUrl = data.photoBackground || "";
        filled.imageAproposUrl = data.imageApropos || "";
        if (!filled.couleur_description) {
          filled.couleur_description = "#666666";
        }
        setForm(filled);
      });
  }, []);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === "file") {
      setForm((f) => ({ ...f, [name]: files[0] || null }));
    } else if (type === "color") {
      setForm((f) => ({ ...f, [name]: value }));
    } else {
      setForm((f) => ({ ...f, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    PAGE_FIELDS.forEach((key) => {
      const value = form[key];
      if (value !== null && value !== undefined) formData.append(key, value);
    });
    fetch("http://localhost:8000/api/page/1", {
      method: "POST",
      body: formData,
    })
      .then(async (res) => {
        setLoading(false);
        if (res.ok) {
          setSnackbar({
            open: true,
            message: "Page mise à jour avec succès !",
            severity: "success",
          });
        } else {
          const err = await res.json();
          setSnackbar({
            open: true,
            message: "Erreur : " + (err.error || res.statusText),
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

  function renderField(key) {
    const value = form[key];
    let champ = null;
    if (["logo", "photobackground", "image_apropos"].includes(key)) {
      champ = (
        <input
          id={key}
          name={key}
          type="file"
          accept="image/*"
          onChange={handleChange}
          style={{
            width: "100%",
            fontSize: 16,
            borderRadius: 8,
            border: "1.5px solid rgb(208, 208, 208)",
            background: "#fff",
            marginBottom: 0,
            padding: "12px 14px",
            transition: "border-color 0.2s, box-shadow 0.2s",
            outline: "none",
          }}
        />
      );
    } else if (key.startsWith("taille")) {
      champ = (
        <input
          id={key}
          name={key}
          type="number"
          value={value || ""}
          onChange={handleChange}
          style={{
            width: "100%",
            fontSize: 16,
            borderRadius: 8,
            border: "1.5px solid rgb(208, 208, 208)",
            background: "#fff",
            marginBottom: 0,
            padding: "12px 14px",
            transition: "border-color 0.2s, box-shadow 0.2s",
            outline: "none",
          }}
        />
      );
    } else if (key.startsWith("couleur")) {
      champ = (
        <input
          id={key}
          name={key}
          type="color"
          value={value || "#000000"}
          onChange={handleChange}
          style={{
            width: 60,
            height: 32,
            border: "none",
            background: "none",
            padding: 0,
          }}
        />
      );
    } else if (key === "menu") {
      const items = Array.isArray(value)
        ? value
        : typeof value === "string"
        ? value
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
        : [];
      champ = (
        <div style={{ marginTop: 4 }}>
          {items.map((item, idx) => (
            <div
              key={idx}
              style={{
                background: "#e3e8f0",
                color: "#0a2342",
                borderRadius: 10,
                padding: "2px 12px",
                fontSize: 14,
                fontWeight: 500,
                letterSpacing: 0.1,
                marginTop: 9,
                marginRight: 10,
                display: "inline-block",
                minWidth: 80,
              }}
            >
              {item}
            </div>
          ))}
        </div>
      );
    } else if (
      key.startsWith("description") ||
      key.endsWith("description") ||
      key.startsWith("avantage") ||
      key.endsWith("description_reserved")
    ) {
      champ = (
        <textarea
          id={key}
          name={key}
          value={value || ""}
          onChange={handleChange}
          style={{
            width: "100%",
            fontSize: 16,
            borderRadius: 8,
            border: "1.5px solid rgb(208, 208, 208)",
            background: "#fff",
            marginBottom: 0,
            padding: "12px 14px",
            transition: "border-color 0.2s, box-shadow 0.2s",
            outline: "none",
            minHeight: 60,
            resize: "vertical",
          }}
        />
      );
    } else {
      champ = (
        <input
          id={key}
          name={key}
          type="text"
          value={value || ""}
          onChange={handleChange}
          style={{
            width: "100%",
            fontSize: 16,
            borderRadius: 8,
            border: "1.5px solid rgb(208, 208, 208)",
            background: "#fff",
            marginBottom: 0,
            padding: "12px 14px",
            transition: "border-color 0.2s, box-shadow 0.2s",
            outline: "none",
          }}
        />
      );
    }
    return (
      <div style={{ marginBottom: 18 }} key={key}>
        <label
          style={{
            display: "block",
            marginBottom: 4,
            fontWeight: 500,
            color: "#222",
          }}
        >
          {getLabel(key)}
        </label>
        {champ}
        {["logo", "photobackground", "image_apropos"].includes(key) && (
          <>
            {value && typeof value !== "string" && value instanceof File && (
              <div style={{ marginTop: 6 }}>
                <img
                  src={URL.createObjectURL(value)}
                  style={{
                    maxWidth: 120,
                    maxHeight: 70,
                    borderRadius: 2,
                    boxShadow: "0 1px 4px 0 rgba(60,72,88,0.08)",
                  }}
                />
              </div>
            )}
            {key !== "logo" &&
              form[key + (key === "image_apropos" ? "AproposUrl" : "Url")] &&
              typeof form[
                key + (key === "image_apropos" ? "AproposUrl" : "Url")
              ] === "string" &&
              form[
                key + (key === "image_apropos" ? "AproposUrl" : "Url")
              ].trim() !== "" && (
                <div style={{ marginTop: 6 }}>
                  <img
                    src={
                      form[
                        key + (key === "image_apropos" ? "AproposUrl" : "Url")
                      ].startsWith("/")
                        ? `http://localhost:8000${
                            form[
                              key +
                                (key === "image_apropos" ? "AproposUrl" : "Url")
                            ]
                          }`
                        : form[
                            key +
                              (key === "image_apropos" ? "AproposUrl" : "Url")
                          ]
                    }
                    style={{
                      maxWidth: 120,
                      maxHeight: 70,
                      borderRadius: 2,
                      boxShadow: "0 1px 4px 0 rgba(60,72,88,0.08)",
                    }}
                  />
                </div>
              )}
          </>
        )}
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh" }}>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <div
          style={{
            background: "#f5f7fa",
            borderRadius: 1,
            padding: 24,
            marginBottom: 32,
            boxShadow: "0 2px 12px 0 rgba(60,72,88,0.08)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 18,
            }}
          >
            <span style={{ fontWeight: 700, fontSize: 20, color: "#0a2342" }}>
              Bannière principale
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
                {renderField("logo")}
              </div>
              <div style={{ flex: 1 }}>{renderField("photobackground")}</div>
            </div>
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ flex: 1 }}>{renderField("taille_logo")}</div>
              <div style={{ flex: 1 }}>
                {renderField("taille_titre_section1")}
              </div>
            </div>
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ flex: 1 }}>{renderField("titre_section1")}</div>
              <div style={{ flex: 1 }}>
                {renderField("description_section1")}
              </div>
            </div>
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ flex: 1 }}>
                {renderField("taille_description_section1")}
              </div>
              <div style={{ flex: 1 }}>{renderField("menu")}</div>
            </div>
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ flex: 1 }}>{renderField("taille_menu")}</div>
              <div style={{ flex: 1 }}></div>
            </div>
          </div>
        </div>
        {/* Section des services */}
        <div
          style={{
            background: "#f5f7fa",
            borderRadius: 14,
            padding: 24,
            marginBottom: 32,
            boxShadow: "0 2px 12px 0 rgba(60,72,88,0.08)",
          }}
        >
          <div
            style={{
              fontWeight: 700,
              fontSize: 20,
              marginBottom: 18,
              color: "#0a2342",
            }}
          >
            Section des services
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ flex: 1 }}>{renderField("titre_service")}</div>
              <div style={{ flex: 1 }}>
                {renderField("taille_titre_service")}
              </div>
            </div>
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ flex: 1 }}>
                {renderField("description_service")}
              </div>
              <div style={{ flex: 1 }}>
                {renderField("taille_description_service")}
              </div>
            </div>
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ flex: 1 }}>
                {renderField("taille_cards_service")}
              </div>
              <div style={{ flex: 1 }}></div>
            </div>
          </div>
        </div>
        {/* Section Statistiques */}
        <div
          style={{
            background: "#f5f7fa",
            borderRadius: 14,
            padding: 24,
            marginBottom: 32,
            boxShadow: "0 2px 12px 0 rgba(60,72,88,0.08)",
          }}
        >
          <div
            style={{
              fontWeight: 700,
              fontSize: 20,
              marginBottom: 18,
              color: "#0a2342",
            }}
          >
            Statistiques
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ flex: 1 }}>{renderField("facts_titre")}</div>
              <div style={{ flex: 1 }}>{renderField("taille_titre_facts")}</div>
            </div>
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ flex: 1 }}>{renderField("facts_description")}</div>
              <div style={{ flex: 1 }}>
                {renderField("taille_description_facts")}
              </div>
            </div>
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ flex: 1 }}>{renderField("taille_cards_facts")}</div>
              <div style={{ flex: 1 }}></div>
            </div>
          </div>
        </div>
        {/* Section des clients */}
        <div
          style={{
            background: "#f5f7fa",
            borderRadius: 14,
            padding: 24,
            marginBottom: 32,
            boxShadow: "0 2px 12px 0 rgba(60,72,88,0.08)",
          }}
        >
          <div
            style={{
              fontWeight: 700,
              fontSize: 20,
              marginBottom: 18,
              color: "#0a2342",
            }}
          >
            Section des clients
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ flex: 1 }}>{renderField("clients_titre")}</div>
              <div style={{ flex: 1 }}>
                {renderField("taille_titre_clients")}
              </div>
            </div>
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ flex: 1 }}>
                {renderField("clients_description")}
              </div>
              <div style={{ flex: 1 }}>
                {renderField("taille_description_clients")}
              </div>
            </div>
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ flex: 1 }}>
                {renderField("taille_cards_clients")}
              </div>
              <div style={{ flex: 1 }}></div>
            </div>
          </div>
        </div>
        {/* Section À propos */}
        <div
          style={{
            background: "#f5f7fa",
            borderRadius: 14,
            padding: 24,
            marginBottom: 32,
            boxShadow: "0 2px 12px 0 rgba(60,72,88,0.08)",
          }}
        >
          <div
            style={{
              fontWeight: 700,
              fontSize: 20,
              marginBottom: 18,
              color: "#0a2342",
            }}
          >
            Section À propos
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ flex: 1 }}>{renderField("apropos_titre")}</div>
              <div style={{ flex: 1 }}>
                {renderField("taille_titre_apropos")}
              </div>
            </div>
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ flex: 1 }}>
                {renderField("description_apropos")}
              </div>
              <div style={{ flex: 1 }}>
                {renderField("taille_description_apropos")}
              </div>
            </div>
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ flex: 1 }}>{renderField("avantage1")}</div>
              <div style={{ flex: 1 }}>{renderField("avantage2")}</div>
            </div>
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ flex: 1 }}>{renderField("avantage3")}</div>
              <div style={{ flex: 1 }}>{renderField("image_apropos")}</div>
            </div>
          </div>
        </div>
        {/* Section Contact rapide */}
        <div
          style={{
            background: "#f5f7fa",
            borderRadius: 14,
            padding: 24,
            marginBottom: 32,
            boxShadow: "0 2px 12px 0 rgba(60,72,88,0.08)",
          }}
        >
          <div
            style={{
              fontWeight: 700,
              fontSize: 20,
              marginBottom: 18,
              color: "#0a2342",
            }}
          >
            Section Contact rapide
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ flex: 1 }}>{renderField("message_titre")}</div>
              <div style={{ flex: 1 }}>
                {renderField("taille_titre_message")}
              </div>
            </div>
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ flex: 1 }}>
                {renderField("message_description")}
              </div>
              <div style={{ flex: 1 }}>
                {renderField("taille_description_message")}
              </div>
            </div>
          </div>
        </div>
        {/* Section Footer */}
        <div
          style={{
            background: "#f5f7fa",
            borderRadius: 14,
            padding: 24,
            marginBottom: 32,
            boxShadow: "0 2px 12px 0 rgba(60,72,88,0.08)",
          }}
        >
          <div
            style={{
              fontWeight: 700,
              fontSize: 20,
              marginBottom: 18,
              color: "#0a2342",
            }}
          >
            Section Footer
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ flex: 1 }}>{renderField("contact_titre")}</div>
              <div style={{ flex: 1 }}>
                {renderField("taille_titre_contact")}
              </div>
            </div>
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ flex: 1 }}>
                {renderField("contact_description")}
              </div>
              <div style={{ flex: 1 }}>{renderField("contact_gmail")}</div>
            </div>
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ flex: 1 }}>{renderField("contact_tel")}</div>
              <div style={{ flex: 1 }}>{renderField("contact_adresse")}</div>
            </div>
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ flex: 1 }}>{renderField("lien_facebook")}</div>
              <div style={{ flex: 1 }}>{renderField("lien_twitter")}</div>
            </div>
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ flex: 1 }}>{renderField("lien_linkedin")}</div>
              <div style={{ flex: 1 }}>{renderField("lien_youtube")}</div>
            </div>
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ flex: 1 }}>
                {renderField("description_reserved")}
              </div>
              <div style={{ flex: 1 }}></div>
            </div>
          </div>
        </div>
        {/* Section de couleurs */}
        <div
          style={{
            background: "#f5f7fa",
            borderRadius: 14,
            padding: 24,
            marginBottom: 32,
            boxShadow: "0 2px 12px 0 rgba(60,72,88,0.08)",
          }}
        >
          <div
            style={{
              fontWeight: 700,
              fontSize: 20,
              marginBottom: 18,
              color: "#0a2342",
            }}
          >
            Section de couleurs
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ flex: 1 }}>
                {renderField("couleur_background1")}
              </div>
              <div style={{ flex: 1 }}>
                {renderField("couleur_background2")}
              </div>
            </div>
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ flex: 1 }}>
                {renderField("couleur_background3")}
              </div>
              <div style={{ flex: 1 }}>{renderField("couleur_titre")}</div>
            </div>
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ flex: 1 }}>
                {renderField("couleur_description")}
              </div>
              <div style={{ flex: 1 }}>{renderField("couleur_texte")}</div>
            </div>
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ flex: 1 }}>{renderField("couleur_icone")}</div>
              <div style={{ flex: 1 }}></div>
            </div>
          </div>
        </div>
        {/* Le reste du formulaire */}
        <form onSubmit={handleSubmit}>
          {chunkArray(
            PAGE_FIELDS.filter(
              (f) =>
                ![
                  "logo",
                  "photobackground",
                  "titre_section1",
                  "taille_titre_section1",
                  "description_section1",
                  "taille_description_section1",
                  "taille_logo",
                  "menu",
                  "taille_menu",
                  "titre_service",
                  "taille_titre_service",
                  "description_service",
                  "taille_description_service",
                  "taille_cards_service",
                  "facts_titre",
                  "taille_titre_facts",
                  "facts_description",
                  "taille_description_facts",
                  "taille_cards_facts",
                  "clients_titre",
                  "taille_titre_clients",
                  "clients_description",
                  "taille_description_clients",
                  "taille_cards_clients",
                  "apropos_titre",
                  "taille_titre_apropos",
                  "description_apropos",
                  "taille_description_apropos",
                  "avantage1",
                  "avantage2",
                  "avantage3",
                  "image_apropos",
                  "message_titre",
                  "taille_titre_message",
                  "message_description",
                  "taille_description_message",
                  "contact_titre",
                  "taille_titre_contact",
                  "contact_description",
                  "contact_gmail",
                  "contact_tel",
                  "contact_adresse",
                  "lien_facebook",
                  "lien_twitter",
                  "lien_linkedin",
                  "lien_youtube",
                  "description_reserved",
                  "couleur_background1",
                  "couleur_background2",
                  "couleur_background3",
                  "couleur_titre",
                  "couleur_description",
                  "couleur_texte",
                  "couleur_icone",
                ].includes(f)
            ),
            2
          ).map((pair, idx) => (
            <div
              key={idx}
              style={{ display: "flex", gap: 24, marginBottom: 0 }}
            >
              {pair.map((field) => (
                <div style={{ flex: 1 }} key={field}>
                  {renderField(field)}
                </div>
              ))}
            </div>
          ))}
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={loading}
            sx={{ mt: 2 }}
          >
            {loading ? "Enregistrement..." : "Enregistrer les modifications"}
          </Button>
        </form>
        <Snackbar
          open={snackbar.open}
          autoHideDuration={6000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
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
    </div>
  );
}
export default PageAcceuil;
