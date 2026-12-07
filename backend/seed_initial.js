// backend/seed_initial.js
// Convierte las contraseñas de la colección "users" a hashes bcrypt.
//
// - Solo modifica el campo "contraseña".
// - No crea ni borra cuentas.
// - Si una contraseña ya es un hash bcrypt, la deja igual (se puede ejecutar varias veces).
//
// Importante: detén el servidor antes de ejecutarlo.
// Uso: npm run seed

const fs = require("fs");
const path = require("path");
const bcrypt = require("bcrypt");

const RUTA_DB = path.join(__dirname, "data", "db.json");
const RONDAS_SALT = 10;

// Un hash bcrypt empieza por $2a$, $2b$ o $2y$, seguido del costo y 53 caracteres.
function esHashBcrypt(texto) {
  return typeof texto === "string" && /^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$/.test(texto);
}

async function inicializarContrasenas() {
  const db = JSON.parse(fs.readFileSync(RUTA_DB, "utf8"));

  if (!Array.isArray(db.users)) {
    throw new Error('No se encontró la colección "users" en db.json');
  }

  let cifradas = 0;
  let omitidas = 0;

  for (const cuenta of db.users) {
    const contrasena = cuenta["contrasena"];

    if (esHashBcrypt(contrasena)) {
      omitidas++; // ya estaba cifrada
    } else if (typeof contrasena === "string" && contrasena !== "") {
      cuenta["contrasena"] = await bcrypt.hash(contrasena, RONDAS_SALT);
      cifradas++;
    } else {
      console.warn(`La cuenta con id_persona ${cuenta.id_persona} no tiene contraseña válida; se omite.`);
      omitidas++;
    }
  }

  if (cifradas > 0) {
    fs.writeFileSync(RUTA_DB, JSON.stringify(db, null, 2) + "\n", "utf8");
  }

  console.log(`Contraseñas cifradas: ${cifradas}. Omitidas (ya cifradas o inválidas): ${omitidas}.`);
}

inicializarContrasenas().catch((error) => {
  console.error("Error al inicializar las contraseñas:", error.message);
  process.exit(1);
});