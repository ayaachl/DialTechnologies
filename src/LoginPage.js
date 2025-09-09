import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    let timeoutId;
    try {
      // Timeout de sécurité (10s)
      const controller = new AbortController();
      timeoutId = setTimeout(() => controller.abort(), 10000);
      const res = await fetch("http://localhost:8000/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email, password: form.password }),
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      if (!res.ok) {
        setError("Erreur serveur : " + res.status);
        setLoading(false);
        return;
      }
      const data = await res.json();
      if (data.success) {
        if (data.admin) {
          if (data.admin.surnom) localStorage.setItem("adminSurnom", data.admin.surnom);
          if (data.admin.email) localStorage.setItem("adminEmail", data.admin.email);
          if (data.admin.telephone) localStorage.setItem("adminTelephone", data.admin.telephone);
          if (data.admin.adresse) localStorage.setItem("adminAdresse", data.admin.adresse);
          if (data.admin.date_naissance) localStorage.setItem("adminDateNaissance", data.admin.date_naissance);
          if (data.admin.mdp) localStorage.setItem("adminMdp", data.admin.mdp);
        }
        navigate("/pageAcceuil");
      } else {
        setError(data.error || "Identifiants invalides");
      }
    } catch (err) {
      if (err.name === "AbortError") {
        setError("Le serveur ne répond pas (timeout)");
      } else {
        setError("Erreur de connexion au serveur");
      }
    }
    setLoading(false);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f7f9fb",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          background: "#fff",
          padding: 36,
          borderRadius: 12,
          boxShadow: "0 4px 24px 0 rgba(10,35,66,0.10)",
          minWidth: 340,
          maxWidth: 380,
        }}
      >
        <h2
          style={{
            textAlign: "center",
            color: "#0a2342",
            fontWeight: 700,
            marginBottom: 24,
          }}
        >
          Connexion
        </h2>
        <div style={{ marginBottom: 18 }}>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="Email"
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
              marginBottom: 0,
            }}
          />
        </div>
        <div style={{ marginBottom: 18 }}>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
            placeholder="Mot de passe"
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
              marginBottom: 0,
            }}
          />
        </div>
        {error && (
          <div style={{ color: "red", marginBottom: 12, textAlign: "center" }}>
            {error}
          </div>
        )}
        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            background: "#0a2342",
            color: "#fff",
            fontWeight: 600,
            fontSize: 16,
            padding: "10px 0",
            borderRadius: 8,
            border: "none",
            cursor: "pointer",
            boxShadow: "0 2px 8px 0 rgba(10,35,66,0.10)",
            transition: "background 0.2s",
          }}
          onMouseOver={(e) => (e.currentTarget.style.background = "#f7b731")}
          onMouseOut={(e) => (e.currentTarget.style.background = "#0a2342")}
        >
          {loading ? "Connexion..." : "Se connecter"}
        </button>
      </form>
    </div>
  );
}

export default LoginPage;
