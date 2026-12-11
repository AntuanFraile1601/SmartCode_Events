// backend/index.js
// Servidor de SmartCode_Events: json-server + endpoint personalizado POST /login.

const path = require("path");
const jsonServer = require("json-server");
const bcrypt = require("bcrypt");

const PUERTO = process.env.PORT || 3001;
const ESTADO_CUENTA_ACTIVA = "ACTIVA";

// Mismos textos que usa authService.js en el frontend
const MENSAJES = {
  datosIncompletos: "Debe enviar correo y contraseña",
  credencialesInvalidas: "Correo o contraseña incorrectos",
  cuentaInactiva: "La cuenta no está activa",
  errorServidor: "Error interno del servidor",
};

const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, "data", "db.json"));
const middlewares = jsonServer.defaults(); // CORS, logger y archivos estáticos

server.use(middlewares);
server.use(jsonServer.bodyParser); // necesario para leer el JSON de req.body

// Respuesta de error con formato siempre igual
function responderError(res, estado, tipoError) {
  return res.status(estado).json({
    exito: false,
    tipoError,
    mensaje: MENSAJES[tipoError],
  });
}

// POST /login  (debe ir ANTES de server.use(router))
server.post("/login", async (req, res) => {
  try {
    const { correo, contrasena } = req.body || {};

    // 1. Validar que lleguen los datos
    if (typeof correo !== "string" || typeof contrasena !== "string" || !correo.trim() || !contrasena) {
      return responderError(res, 400, "datosIncompletos");
    }

    // 2. Leer las colecciones desde json-server
    const personas = router.db.get("personas").value();
    const users = router.db.get("users").value();
    const roles = router.db.get("roles").value();

    // 3. Buscar la persona por correo electrónico
    const correoBuscado = correo.trim().toLowerCase();
    const persona = personas.find(
      (p) => typeof p.correo_electronico === "string" && p.correo_electronico.toLowerCase() === correoBuscado
    );
    if (!persona) {
      return responderError(res, 401, "credencialesInvalidas");
    }

    // 4. Buscar su cuenta por id_persona
    const cuenta = users.find((u) => u.id_persona === persona.id_persona);
    if (!cuenta) {
      return responderError(res, 401, "credencialesInvalidas");
    }

    // 5. Verificar la contraseña con bcrypt
    const contrasenaCorrecta = await bcrypt.compare(contrasena, cuenta["contrasena"]);
    if (!contrasenaCorrecta) {
      return responderError(res, 401, "credencialesInvalidas");
    }

    // 6. Comprobar que la cuenta esté activa
    if (cuenta.estado_cuenta !== ESTADO_CUENTA_ACTIVA) {
      return responderError(res, 403, "cuentaInactiva");
    }

    // 7. Obtener el rol por id_rol
    const rol = roles.find((r) => r.id_rol === cuenta.id_rol);
    if (!rol) {
      return responderError(res, 401, "credencialesInvalidas");
    }

    // 8. Responder sin la contraseña
    return res.status(200).json({
      exito: true,
      usuario: {
        id_persona: persona.id_persona,
        nombre_completo: persona.nombre_completo,
        correo_electronico: persona.correo_electronico,
        id_rol: rol.id_rol,
        nombre_rol: rol.nombre_rol,
      },
    });
  } catch (error) {
    console.error("Error en POST /login:", error.message);
    return responderError(res, 500, "errorServidor");
  }
});

// Rutas normales de json-server: /personas, /users, /roles
server.use(router);

// Errores no controlados (por ejemplo, un JSON mal formado en el cuerpo)
server.use((error, req, res, next) => {
  if (error.type === "entity.parse.failed") {
    return responderError(res, 400, "datosIncompletos");
  }
  console.error("Error del servidor:", error.message);
  return responderError(res, 500, "errorServidor");
});

server.listen(PUERTO, () => {
  console.log(`SmartCode_Events backend en http://localhost:${PUERTO}`);
});