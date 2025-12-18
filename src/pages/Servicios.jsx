import React from "react";

export default function Servicios() {
  const servicios = [
    {
      id: 1,
      titulo: "Envío Rápido y Seguro",
      descripcion:
        "Ofrecemos envíos a todo el país con seguimiento en tiempo real y embalaje de máxima seguridad.",
      icono: "🚚",
    },
    {
      id: 2,
      titulo: "Atención Personalizada",
      descripcion:
        "Nuestro equipo de soporte está disponible 24/7 para ayudarte antes, durante y después de tu compra.",
      icono: "💬",
    },
    {
      id: 3,
      titulo: "Garantía Extendida",
      descripcion:
        "Todos nuestros productos cuentan con garantía oficial y opción de extensión hasta 2 años adicionales.",
      icono: "🛡️",
    },
    {
      id: 4,
      titulo: "Instalación y Configuración",
      descripcion:
        "Brindamos servicios de instalación y configuración a domicilio en las principales ciudades del país.",
      icono: "🔧",
    },
    {
      id: 5,
      titulo: "Devoluciones Fáciles",
      descripcion:
        "Si no estás conforme con tu compra, te ofrecemos una política de devolución rápida y sin complicaciones.",
      icono: "↩️",
    },
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Nuestros Servicios</h1>
      <p style={styles.subtitle}>
        En <strong>TotalStore</strong> no solo vendemos productos, también te ofrecemos una experiencia completa 🛍️
      </p>

      <div style={styles.grid}>
        {servicios.map((servicio) => (
          <div key={servicio.id} style={styles.card}>
            <div style={styles.icon}>{servicio.icono}</div>
            <h3 style={styles.cardTitle}>{servicio.titulo}</h3>
            <p style={styles.cardText}>{servicio.descripcion}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// 🎨 Estilos inline
const styles = {
  container: {
    padding: "2rem",
    textAlign: "center",
    background: "#f9f9f9",
    minHeight: "80vh",
  },
  title: {
    fontSize: "2rem",
    color: "#007bff",
    marginBottom: "0.5rem",
  },
  subtitle: {
    color: "#555",
    marginBottom: "2rem",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "1.5rem",
    justifyContent: "center",
  },
  card: {
    backgroundColor: "white",
    borderRadius: "10px",
    padding: "1.5rem",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  },
  icon: {
    fontSize: "2rem",
    marginBottom: "1rem",
  },
  cardTitle: {
    fontSize: "1.2rem",
    color: "#007bff",
    marginBottom: "0.5rem",
  },
  cardText: {
    color: "#555",
  },
};
