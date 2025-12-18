import React from "react";
import { Link } from "react-router-dom";

export default function Inicio() {
  return (
    <div style={styles.container}>
      {/* Banner principal */}
      <section style={styles.banner}>
        <h1 style={styles.title}>Bienvenido a TotalStore 💻</h1>
        <p style={styles.subtitle}>
          Encuentra los mejores productos: vestimentas, calzados, joyerias y tecnologicos al mejor precio.
        </p>
        <Link to="/productos" style={styles.button}>
          Ver productos
        </Link>
      </section>

      {/* Sección de presentación */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>¿Por qué elegirnos?</h2>
        <p style={styles.text}>
          En <strong>TotalStore</strong> ofrecemos calidad, garantía y servicio.
          Trabajamos con las mejores marcas del mercado y brindamos atención
          personalizada a cada cliente.
        </p>
      </section>

      
    </div>
  );
}

// 🎨 Estilos en línea
const styles = {
  container: {
    paddingTop: "7rem",
    padding: "2rem",
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
  },
  banner: {
    background: "linear-gradient(135deg, #007bff, #00bcd4)",
    color: "white",
    padding: "4rem 2rem",
    borderRadius: "10px",
    marginBottom: "3rem",
  },
  title: {
    fontSize: "2.5rem",
    marginBottom: "1rem",
  },
  subtitle: {
    fontSize: "1.2rem",
    marginBottom: "1.5rem",
  },
  button: {
    background: "white",
    color: "#007bff",
    padding: "0.8rem 1.5rem",
    borderRadius: "5px",
    textDecoration: "none",
    fontWeight: "bold",
    transition: "0.3s",
  },
  section: {
    marginBottom: "3rem",
  },
  sectionTitle: {
    fontSize: "1.8rem",
    marginBottom: "1rem",
  },
  text: {
    fontSize: "1rem",
    maxWidth: "600px",
    margin: "0 auto",
    color: "#444",
  },
  productGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "1.5rem",
    marginTop: "1rem",
  },
  productCard: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "1rem",
    transition: "0.3s",
    backgroundColor: "#fff",
  },
  image: {
    width: "100%",
    borderRadius: "8px",
    marginBottom: "0.5rem",
  },
  productTitle: {
    fontSize: "1.1rem",
    margin: "0.5rem 0",
  },
  price: {
    color: "#007bff",
    fontWeight: "bold",
  },
};
