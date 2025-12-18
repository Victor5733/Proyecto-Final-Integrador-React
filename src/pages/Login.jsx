import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { usuario, login, logout, registrar } = useAuth(); // 👈 usamos ambas funciones del contexto
  const navigate = useNavigate();

  const [modoRegistro, setModoRegistro] = useState(false); // alterna entre login/registro
  const [nombre, setNombre] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (modoRegistro) {
      // 👤 Modo registro
      const nuevoUsuario = { nombre, password };
      const registrado = registrar(nuevoUsuario);
      if (registrado) {
        alert("✅ Usuario registrado correctamente. Ahora puedes iniciar sesión.");
        setModoRegistro(false); // cambia al modo login
      } else {
        alert("⚠️ El usuario ya existe.");
      }
    } else {
      // 🔑 Modo login
      const logueado = login(nombre, password);
      if (logueado) {
        alert("✅ Sesión iniciada correctamente.");
        navigate("/productos"); // redirige al home o productos
      } else {
        alert("❌ Usuario o contraseña incorrectos.");
      }
    }
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "3rem auto",
        padding: "2rem",
        border: "1px solid #ccc",
        borderRadius: "10px",
        textAlign: "center",
        backgroundColor: "#f9f9f9",
      }}
    >
      <h2>{modoRegistro ? "Registrar usuario" : "Iniciar sesión"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Usuario"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
          style={{
            display: "block",
            margin: "1rem auto",
            padding: "0.5rem",
            width: "80%",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{
            display: "block",
            margin: "1rem auto",
            padding: "0.5rem",
            width: "80%",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />

        <button
          type="submit"
          style={{
            backgroundColor: modoRegistro ? "#28a745" : "#007bff",
            color: "#fff",
            padding: "0.5rem 1rem",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            width: "80%",
          }}
        >
          {modoRegistro ? "Registrarse" : "Iniciar sesión"}
        </button>
      </form>

      <p style={{ marginTop: "1rem" }}>
        {modoRegistro ? "¿Ya tienes cuenta?" : "¿No tienes cuenta?"}{" "}
        <button
          onClick={() => setModoRegistro(!modoRegistro)}
          style={{
            background: "none",
            border: "none",
            color: "#007bff",
            textDecoration: "underline",
            cursor: "pointer",
          }}
        >
          {modoRegistro ? "Iniciar sesión" : "Registrarse"}
        </button>
      </p>
    </div>
  );
}
