// import React from "react";
// import { Navigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// export default function RutaProtegida({ children }) {
//   const { usuario } = useAuth();

//   // 🔒 Si no hay usuario logueado, redirige al login
//   if (!usuario) {
//     alert("Debes iniciar sesión para acceder al carrito 🛒");
//     return <Navigate to="/login" replace />;
//   }

//   // ✅ Si hay usuario logueado, renderiza el contenido protegido
//   return children;
// }

import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthContext } from "../context/AuthContext";

function RutaProtegida({ children, soloAdmin = false }) {
  const { usuario, cargando } = useAuthContext();
  const location = useLocation();

  if (cargando) {
    return <div>Cargando...</div>;
  }
 
  if (!usuario) {
    // Pasa el state actual (que contiene el carrito) a /login
    return <Navigate to="/iniciar-sesion" state={location.state} replace />;
  }

  if (soloAdmin && usuario.nombre !== "admin") {
    return <Navigate to="/productos" replace />;
  }
  return children;
} export default RutaProtegida;


