// frontend/src/services/authService.js
// Servicio de autenticación de SmartCode_Events.
// Usa fetch nativo para llamar al endpoint POST /login del backend (json-server).

const API_URL = "http://localhost:3001";

// Mensajes que luego puede mostrar Login.jsx
const MENSAJES = {
  datosIncompletos: "Debe ingresar correo y contraseña",
  credencialesInvalidas: "Correo o contraseña incorrectos",
  cuentaInactiva: "La cuenta no está activa",
  errorServidor: "Error interno del servidor",
  errorConexion: "No se pudo conectar con el servidor",
};

// Crea la respuesta de error con un formato siempre igual.
function crearError(tipoError) {
  return {
    exito: false,
    tipoError,
    mensaje: MENSAJES[tipoError],
  };
}

// Lee el JSON de la respuesta. Si el servidor no devolvió un JSON válido,
// devuelve null en lugar de lanzar un error.
async function leerJson(respuesta) {
  try {
    return await respuesta.json();
  } catch {
    return null;
  }
}

/**
 * Autentica a un usuario con su correo y contraseña
 * enviándolos al backend (POST /login).
 *
 * Si todo es correcto devuelve:
 * {
 *   exito: true,
 *   usuario: {
 *     id_persona,
 *     nombre_completo,
 *     correo_electronico,
 *     id_rol,
 *     nombre_rol,
 *   },
 * }
 *
 * Si algo falla devuelve:
 * {
 *   exito: false,
 *   tipoError: "datosIncompletos" | "credencialesInvalidas" | "cuentaInactiva"
 *              | "errorServidor" | "errorConexion",
 *   mensaje: "texto para mostrar al usuario",
 * }
 */
export async function iniciarSesion(correo, contrasena) {
  try {
    // 1. Enviar las credenciales al backend
    const respuesta = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ correo: correo.trim(), contrasena }),
    });

    // 2. Leer la respuesta del servidor
    const datos = await leerJson(respuesta);

    // 3. Inicio de sesión correcto: devolver el usuario recibido
   if 
      (
        respuesta.ok &&
        datos &&
        datos.exito === true &&
        datos.usuario &&
        datos.token
      )
      {
        return{ exito: true, usuario: datos.usuario, token: datos.token, }; 
      } 

    // 4. Error conocido enviado por el backend
    //    (credencialesInvalidas, cuentaInactiva, datosIncompletos, errorServidor)
    if (datos && MENSAJES[datos.tipoError]) {
      return crearError(datos.tipoError);
    }

    // 5. Respuesta inesperada del servidor
    return crearError("errorServidor");
  } catch (error) {
    // Servidor apagado, sin red, etc.
    return crearError("errorConexion");
  }
}