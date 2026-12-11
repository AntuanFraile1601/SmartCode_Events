import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Inicio from "./modules/inicio/pages/inicio";

import Registro from "./modules/autenticacion/pages/registro"; 

import Login from "./modules/autenticacion/pages/login";
import InicioAdmin from "./modules/inicio/pages/inicioAdmin";

// Clave de localStorage donde se conserva el usuario autenticado.
const CLAVE_USUARIO = "usuarioAutenticado";
const CLAVE_TOKEN = "tokenAutenticacion";

// Roles válidos, tomados de la colección "roles" de db.json
// (1 = Administrador, 2 = Cliente).
const ROLES_VALIDOS = [1, 2, 3, 4, 5];

// Deja solo los datos del usuario que se pueden conservar.
// Es una lista cerrada: cualquier otro campo (por ejemplo una contraseña
// que llegara por error desde el backend) nunca se guarda.
function limpiarUsuario(usuario) {
  return {
    id_persona: usuario.id_persona,
    nombre_completo: usuario.nombre_completo,
    correo_electronico: usuario.correo_electronico,
    id_rol: usuario.id_rol,
    nombre_rol: usuario.nombre_rol,
  };
}

// Comprueba que un valor recuperado de localStorage tenga la forma esperada.
function esUsuarioValido(usuario) {
  return (
    usuario !== null &&
    typeof usuario === "object" &&
    !Array.isArray(usuario) &&
    usuario.id_persona !== undefined &&
    usuario.id_persona !== null &&
    typeof usuario.nombre_completo === "string" &&
    usuario.nombre_completo.trim() !== "" &&
    ROLES_VALIDOS.includes(usuario.id_rol)
    
  );
}

// Recupera el usuario guardado. Devuelve null (visitante) si no hay nada,
// si el JSON está dañado o si los datos no son válidos; en esos dos últimos
// casos elimina la entrada.
function leerUsuarioGuardado() {
  try {
    const texto = localStorage.getItem(CLAVE_USUARIO);
    if (texto === null) return null;

    const usuario = JSON.parse(texto);
    if (esUsuarioValido(usuario)) return limpiarUsuario(usuario);

    localStorage.removeItem(CLAVE_USUARIO);
    return null;
  } catch {
    // JSON dañado o localStorage no disponible.
    try {
      localStorage.removeItem(CLAVE_USUARIO);
    } catch {
      // Sin acceso a localStorage: se continúa como visitante.
    }
    return null;
  }
}


function App() {
  // Usuario autenticado compartido entre las páginas.
  // Se inicializa con el usuario guardado en localStorage (si existe y es válido).
  // Guarda solo los datos del usuario (nunca la contraseña).
  const [usuarioAutenticado, setUsuarioAutenticado] = useState(leerUsuarioGuardado);
  const [tokenAutenticacion, setTokenAutenticacion] = useState(
  () => localStorage.getItem(CLAVE_TOKEN)
);

  // Inicio de sesión exitoso: actualiza el estado compartido y guarda el usuario.
  const manejarLoginExitoso = (usuario, token) => {
    const usuarioLimpio = limpiarUsuario(usuario);
    setUsuarioAutenticado(usuarioLimpio);
    setTokenAutenticacion(token);
    try 
    {
      localStorage.setItem(CLAVE_USUARIO, JSON.stringify(usuarioLimpio));
      localStorage.setItem(CLAVE_TOKEN, token);

    }
    catch
    {
      // Si no se puede guardar, la sesión sigue activa pero no persistirá al recargar.
    }
  };

  // Cierre de sesión: elimina el usuario del estado compartido y de localStorage.
  // (La redirección a "/" la hace el Navbar.)
  const cerrarSesion = () => {
    setUsuarioAutenticado(null);
    setTokenAutenticacion(null);

    try {
      localStorage.removeItem(CLAVE_USUARIO);
      localStorage.removeItem(CLAVE_TOKEN);
    } catch {
      // Sin acceso a localStorage: el estado ya quedó limpio.
    }
  };

  return (
    <>
      <Navbar usuario={usuarioAutenticado} onCerrarSesion={cerrarSesion} />

      <Routes>
        <Route path="/" element={<Inicio />} />

         <Route path="/registro" element={<Registro />} />  

        <Route
          path="/login"
          element={<Login onLoginExitoso={manejarLoginExitoso} />}
        />

        <Route
          path="/inicio-admin"
          element={
            usuarioAutenticado?.id_rol === 1 ? (
              <InicioAdmin
                usuario={usuarioAutenticado}
                token={tokenAutenticacion}
              />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />


      </Routes>

      <Footer usuario={usuarioAutenticado} />
    </>
  );
}

export default App;