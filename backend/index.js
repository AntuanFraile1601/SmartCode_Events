// backend/index.js
// Servidor de SmartCode_Events: json-server + endpoints personalizados POST /login y POST /registro.

const path = require("path");
const jsonServer = require("json-server");
const bcrypt = require("bcrypt");
const crypto = require("crypto");

// cargar la clave privada desde backend/.env
process.loadEnvFile(path.join(__dirname, ".env"));

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) 
{
  throw new Error("No se encontró JWT_SECRET en backend/.env");
}

// genera un token de autenticación firmado.
function generarToken(idPersona) {
  const encabezado = Buffer.from(
    JSON.stringify({ alg: "HS256", typ: "JWT" })
  ).toString("base64url");

  const contenido = Buffer.from(
    JSON.stringify({
      id_persona: idPersona,
      exp: Math.floor(Date.now() / 1000) + 60 * 60
    })
  ).toString("base64url");

  const datos = `${encabezado}.${contenido}`;

  const firma = crypto
    .createHmac("sha256", JWT_SECRET)
    .update(datos)
    .digest("base64url");

  return `${datos}.${firma}`;
}

// verifica que el token sea auténtico y no esté vencido.
function verificarToken(token) 
{
  try 
  {
    const partes = token.split(".");

    if (partes.length !== 3) return null;

    const [encabezado, contenido, firma] = partes;
    const datos = `${encabezado}.${contenido}`;

    const firmaEsperada = crypto
      .createHmac("sha256", JWT_SECRET)
      .update(datos)
      .digest("base64url");

    const firmaRecibidaBuffer = Buffer.from(firma);
    const firmaEsperadaBuffer = Buffer.from(firmaEsperada);

    if (
      firmaRecibidaBuffer.length !== firmaEsperadaBuffer.length ||
      !crypto.timingSafeEqual(firmaRecibidaBuffer, firmaEsperadaBuffer)
    ) 
    {
      return null;
    }

    const payload = JSON.parse(
      Buffer.from(contenido, "base64url").toString("utf8")
    );

    if (
      !Number.isInteger(payload.id_persona) ||
      !Number.isInteger(payload.exp) ||
      payload.exp <= Math.floor(Date.now() / 1000)
    ) 
    {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}

// comprueba que la solicitud pertenezca a un administrador activo.
function verificarAdministrador(req, res, next) {
  const autorizacion = req.headers.authorization;

  if (!autorizacion || !autorizacion.startsWith("Bearer ")) 
  {
    return res.status(401).json({ exito: false,mensaje: "Debe iniciar sesión para realizar esta acción."});
  }

  const token = autorizacion.slice(7);
  const payload = verificarToken(token);

  if (!payload) 
  {
    return res.status(401).json({ exito: false, mensaje: "La sesión no es válida o ha vencido."});
  }

  const usuarios = router.db.get("users").value();
  const roles = router.db.get("roles").value();

  const cuenta = usuarios.find(
    (u) => u.id_persona === payload.id_persona
  );

  if (!cuenta || cuenta.estado_cuenta !== ESTADO_CUENTA_ACTIVA) 
  {
    return res.status(403).json({ exito: false, mensaje: "La cuenta no está activa."});
  }

  const rol = roles.find((r) => r.id_rol === cuenta.id_rol);

  if (!rol || rol.id_rol !== 1) 
  {
    return res.status(403).json({ exito: false, mensaje: "Solo un administrador puede realizar esta acción." });
  }
next();
}

const PUERTO = process.env.PORT || 3001;
const ESTADO_CUENTA_ACTIVA = "ACTIVA";
const NOMBRE_ROL_CLIENTE = "Cliente"; // rol que recibe todo usuario que se registra solo
const RONDAS_SALT = 10; // mismo costo que usa seed_initial.js
const FORMATO_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Mismos textos que usa authService.js en el frontend
const MENSAJES = {
  datosIncompletos: "Debe enviar correo y contraseña",
  credencialesInvalidas: "Correo o contraseña incorrectos",
  cuentaInactiva: "La cuenta no está activa",
  errorServidor: "Error interno del servidor",
  // Registro
  registroIncompleto: "Completa todos los campos obligatorios",
  correoInvalido: "Ingresa un correo válido",
  correoDuplicado: "Ya existe una cuenta con este correo",
  documentoDuplicado: "Ya existe una cuenta con este número de documento",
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

function esTextoNoVacio(valor) {
  return typeof valor === "string" && valor.trim() !== "";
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

    // 8. responder sin la contraseña

    return res.status(200).json({
    exito: true,
    token: generarToken(persona.id_persona),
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

// Crear usuarios internos. Solo puede hacerlo un administrador.
server.post("/usuarios-internos", verificarAdministrador, async (req, res) => {
  try {
    const {
      nombre_completo,
      tipo_documento,
      numero_documento,
      correo_electronico,
      telefono,
      contrasena,
      id_rol
    } = req.body || {};

    // 1. Validar los campos obligatorios.
    if (
      !nombre_completo?.trim() ||
      !tipo_documento?.trim() ||
      !numero_documento?.trim() ||
      !correo_electronico?.trim() ||
      !telefono?.trim() ||
      typeof contrasena !== "string" ||
      !contrasena ||
      ![3, 4, 5].includes(Number(id_rol))
    ) {
      return res.status(400).json({
        exito: false,
        mensaje: "Todos los campos son obligatorios y debe seleccionar un rol interno válido."
      });
    }

    const personas = router.db.get("personas").value();
    const usuarios = router.db.get("users").value();
    const roles = router.db.get("roles").value();

    const correo = correo_electronico.trim().toLowerCase();
    const documento = numero_documento.trim();
    const rol = roles.find(r => r.id_rol === Number(id_rol));

    if (!rol || ![3, 4, 5].includes(rol.id_rol)) {
      return res.status(400).json({
        exito: false,
        mensaje: "El rol seleccionado no está permitido."
      });
    }

    // 2. Buscar si ya existe una persona con ese correo o documento.
    const personaExistente = personas.find(p =>
      p.correo_electronico?.toLowerCase() === correo ||
      p.numero_documento === documento
    );

    let persona;

    if (personaExistente) {
      // Solo reutilizar personas que todavía no tengan cuenta.
      if (usuarios.some(u => u.id_persona === personaExistente.id_persona)) {
        return res.status(409).json({
          exito: false,
          mensaje: "Ya existe una cuenta con esos datos."
        });
      }

      // Comprobar que ambos datos correspondan a la misma persona.
      if (
        personaExistente.correo_electronico?.toLowerCase() !== correo ||
        personaExistente.numero_documento !== documento
      ) {
        return res.status(409).json({
          exito: false,
          mensaje: "El correo o documento ya está registrado con otros datos."
        });
      }

      persona = personaExistente;
    } else {
      // 3. Crear el registro de la persona.
      const nuevoId = personas.length
        ? Math.max(...personas.map(p => p.id_persona)) + 1
        : 1;

      persona = {
        id_persona: nuevoId,
        nombre_completo: nombre_completo.trim(),
        tipo_documento: tipo_documento.trim(),
        numero_documento: documento,
        correo_electronico: correo,
        telefono: telefono.trim()
      };

      router.db.get("personas").push(persona).write();
    }

    // 4. Encriptar la contraseña con bcrypt.
    const contrasenaHash = await bcrypt.hash(contrasena, 10);

    // 5. Crear la cuenta del usuario.
    const nuevaCuenta = 
    {
      id_persona: persona.id_persona,
      contrasena: contrasenaHash,
      id_rol: rol.id_rol,
      estado_cuenta: ESTADO_CUENTA_ACTIVA
    };

    router.db.get("users").push(nuevaCuenta).write();

    return res.status(201).json({
      exito: true,
      mensaje: "Usuario interno creado correctamente.",
      usuario: 
      {
        id_persona: persona.id_persona,
        nombre_completo: persona.nombre_completo,
        correo_electronico: persona.correo_electronico,
        id_rol: rol.id_rol,
        nombre_rol: rol.nombre_rol
      }
    });

  } catch (error) 
  {
    console.error("Error al crear usuario interno:", error.message);

    return res.status(500).json({exito: false, mensaje: "No se pudo crear el usuario interno."});
  }
});

// POST /registro  (RF-AGU-001: registro de un cliente nuevo)
// Crea una fila en "personas" y otra en "users" con rol Cliente.
// El rol NUNCA se toma del cuerpo de la petición: así nadie puede registrarse como administrador.
server.post("/registro", async (req, res) => {
  try {
    const {
      nombre_completo,
      tipo_documento,
      numero_documento,
      correo_electronico,
      telefono,
      contrasena,
    } = req.body || {};

    // 1. Validar que lleguen todos los datos
    const textos = [nombre_completo, tipo_documento, numero_documento, correo_electronico, telefono];
    if (!textos.every(esTextoNoVacio) || typeof contrasena !== "string" || !contrasena) {
      return responderError(res, 400, "registroIncompleto");
    }

    const correo = correo_electronico.trim().toLowerCase();
    if (!FORMATO_CORREO.test(correo)) {
      return responderError(res, 400, "correoInvalido");
    }
    const documento = numero_documento.trim();

    // 2. Buscar el rol Cliente por nombre (no se fija el número a mano)
    const rolCliente = router.db
      .get("roles")
      .value()
      .find((r) => r.nombre_rol === NOMBRE_ROL_CLIENTE);
    if (!rolCliente) {
      console.error(`Error en POST /registro: no existe el rol "${NOMBRE_ROL_CLIENTE}" en db.json`);
      return responderError(res, 500, "errorServidor");
    }

    // 3. Cifrar la contraseña (RNF-AGU-003: nunca se guarda en texto plano)
    const contrasenaCifrada = await bcrypt.hash(contrasena, RONDAS_SALT);

    // 4. Duplicados e inserción, sin ningún await en medio:
    //    así dos registros simultáneos no pueden repetir correo, documento ni id_persona.
    const personas = router.db.get("personas").value();

    const correoRepetido = personas.some(
      (p) => typeof p.correo_electronico === "string" && p.correo_electronico.toLowerCase() === correo
    );
    if (correoRepetido) {
      return responderError(res, 409, "correoDuplicado");
    }
    if (personas.some((p) => p.numero_documento === documento)) {
      return responderError(res, 409, "documentoDuplicado");
    }

    const idPersona = personas.reduce((mayor, p) => Math.max(mayor, p.id_persona), 0) + 1;

    const persona = {
      id_persona: idPersona,
      nombre_completo: nombre_completo.trim(),
      tipo_documento: tipo_documento.trim(),
      numero_documento: documento,
      correo_electronico: correo,
      telefono: telefono.trim(),
    };
    const cuenta = {
      id_persona: idPersona,
      contrasena: contrasenaCifrada,
      id_rol: rolCliente.id_rol,
      estado_cuenta: ESTADO_CUENTA_ACTIVA,
    };

    router.db.get("personas").push(persona).write();
    router.db.get("users").push(cuenta).write();

    // 5. Responder sin la contraseña
    return res.status(201).json({
      exito: true,
      usuario: {
        id_persona: persona.id_persona,
        nombre_completo: persona.nombre_completo,
        correo_electronico: persona.correo_electronico,
        id_rol: rolCliente.id_rol,
        nombre_rol: rolCliente.nombre_rol,
      },
    });
  } catch (error) {
    console.error("Error en POST /registro:", error.message);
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