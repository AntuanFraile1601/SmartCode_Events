import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import "../styles/registro.css";

// Ruta existente en los componentes compartidos aprobados (Navbar)
const RUTA_INICIAR_SESION = "/login";

// Backend simulado (json-server). Si el puerto cambia, se cambia aquí.
const URL_API = "http://localhost:3001";
const MENSAJE_SIN_CONEXION = "No se pudo conectar con el servidor. Intenta de nuevo.";
const MENSAJE_EXITO = "Cuenta creada. Ahora puedes iniciar sesión.";
const ESPERA_REDIRECCION_MS = 1500;

// "valor" es lo que se guarda en db.json; "etiqueta" es lo que ve la persona.
// Pendiente: confirmar con el equipo si habrá más tipos (extranjería, pasaporte...).
const TIPOS_DOCUMENTO = [
  { valor: "cedula de ciudadania", etiqueta: "Cédula de ciudadanía" },
  { valor: "tarjeta de identidad", etiqueta: "Tarjeta de identidad" },
];

const DATOS_INICIALES = {
  nombreCompleto: "",
  tipoDocumento: "",
  numeroDocumento: "",
  correo: "",
  telefono: "",
  contrasena: "",
};

const FORMATO_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Solo se validan los datos obligatorios de RF-AGU-001 y el formato del correo.
// Las reglas de contraseña, documento y teléfono no están documentadas: no se inventan.
function validar(datos) {
  const errores = {};

  if (!datos.nombreCompleto.trim()) {
    errores.nombreCompleto = "Ingresa tu nombre completo.";
  }
  if (!datos.tipoDocumento) {
    errores.tipoDocumento = "Selecciona un tipo de documento.";
  }
  if (!datos.numeroDocumento.trim()) {
    errores.numeroDocumento = "Ingresa tu número de documento.";
  }
  if (!datos.correo.trim()) {
    errores.correo = "Ingresa tu correo electrónico.";
  } else if (!FORMATO_CORREO.test(datos.correo.trim())) {
    errores.correo = "Ingresa un correo válido, por ejemplo nombre@correo.com.";
  }
  if (!datos.telefono.trim()) {
    errores.telefono = "Ingresa tu número de teléfono.";
  }
  if (!datos.contrasena) {
    errores.contrasena = "Ingresa una contraseña.";
  }

  return errores;
}

// Mensaje de error bajo el campo (README §9: rojo, texto pequeño)
function MensajeError({ id, mensaje }) {
  if (!mensaje) return null;
  return (
    <div id={id} className="invalid-feedback d-block" role="alert">
      {mensaje}
    </div>
  );
}

function Registro() {
  const [datos, setDatos] = useState(DATOS_INICIALES);
  const [errores, setErrores] = useState({});
  const [verContrasena, setVerContrasena] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [aviso, setAviso] = useState(null); // { tipo: "exito" | "error", texto }
  const navigate = useNavigate();

  const manejarCambio = (evento) => {
    const { name, value } = evento.target;
    setDatos((anterior) => ({ ...anterior, [name]: value }));
    // Al corregir un campo se quita su error
    setErrores((anterior) => ({ ...anterior, [name]: undefined }));
  };

  const manejarEnvio = async (evento) => {
    evento.preventDefault();
    setAviso(null);

    const erroresNuevos = validar(datos);
    setErrores(erroresNuevos);
    if (Object.keys(erroresNuevos).length > 0) return;

    setEnviando(true);
    try {
      // El backend asigna el rol Cliente y cifra la contraseña
      const respuesta = await fetch(`${URL_API}/registro`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre_completo: datos.nombreCompleto.trim(),
          tipo_documento: datos.tipoDocumento,
          numero_documento: datos.numeroDocumento.trim(),
          correo_electronico: datos.correo.trim(),
          telefono: datos.telefono.trim(),
          contrasena: datos.contrasena,
        }),
      });
      const resultado = await respuesta.json();

      if (resultado.exito) {
        setDatos(DATOS_INICIALES);
        setAviso({ tipo: "exito", texto: MENSAJE_EXITO });
        setTimeout(() => navigate(RUTA_INICIAR_SESION), ESPERA_REDIRECCION_MS);
        return;
      }

      // Los duplicados se muestran en su propio campo; el resto, en el aviso
      if (resultado.tipoError === "correoDuplicado") {
        setErrores({ correo: resultado.mensaje });
      } else if (resultado.tipoError === "documentoDuplicado") {
        setErrores({ numeroDocumento: resultado.mensaje });
      } else {
        setAviso({ tipo: "error", texto: resultado.mensaje });
      }
    } catch {
      setAviso({ tipo: "error", texto: MENSAJE_SIN_CONEXION });
    } finally {
      setEnviando(false);
    }
  };

  const claseCampo = (campo, base) =>
    errores[campo] ? `${base} is-invalid` : base;

  return (
    <main>
      {aviso && (
        <div className="toast-container position-fixed top-0 start-50 translate-middle-x p-3">
          <div
            className={`toast show ${aviso.tipo === "exito" ? "toast-exito" : "toast-error"}`}
            role="alert"
            aria-live="assertive"
            aria-atomic="true"
          >
            <div className="toast-body text-center">{aviso.texto}</div>
          </div>
        </div>
      )}

      <div className="container py-4 py-md-5">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-7 col-lg-5 col-xl-4">
            <section className="card registro-tarjeta" aria-labelledby="registro-titulo">
              <div className="card-body p-4">
                {/* Reemplazar por el logo real cuando esté disponible */}
                <div
                  className="se-imagen-vacia d-flex align-items-center justify-content-center rounded py-2 mb-3"
                >
                  <i className="bi bi-image" aria-hidden="true"></i>
                </div>

                <h1 id="registro-titulo" className="card-title h4 text-center mb-1">
                  Regístrate
                </h1>
                <p className="se-subtitulo small text-center mb-4">
                  Únete para cotizar y reservar tu evento
                </p>

                <form className="registro-formulario" onSubmit={manejarEnvio} noValidate>
                  {/* Nombre completo */}
                  <div className="mb-3">
                    <label htmlFor="registro-nombre" className="form-label">
                      Nombre completo
                    </label>
                    <input
                      id="registro-nombre"
                      name="nombreCompleto"
                      type="text"
                      className={claseCampo("nombreCompleto", "form-control")}
                      placeholder="Nombre completo"
                      autoComplete="name"
                      value={datos.nombreCompleto}
                      onChange={manejarCambio}
                      aria-invalid={Boolean(errores.nombreCompleto)}
                      aria-describedby={errores.nombreCompleto ? "registro-nombre-error" : undefined}
                    />
                    <MensajeError id="registro-nombre-error" mensaje={errores.nombreCompleto} />
                  </div>

                  {/* Tipo de documento */}
                  <div className="mb-3">
                    <label htmlFor="registro-tipo-documento" className="form-label">
                      Tipo de documento
                    </label>
                    <select
                      id="registro-tipo-documento"
                      name="tipoDocumento"
                      className={claseCampo("tipoDocumento", "form-select")}
                      value={datos.tipoDocumento}
                      onChange={manejarCambio}
                      aria-invalid={Boolean(errores.tipoDocumento)}
                      aria-describedby={errores.tipoDocumento ? "registro-tipo-documento-error" : undefined}
                    >
                      <option value="" disabled>
                        Tipo de documento
                      </option>
                      {TIPOS_DOCUMENTO.map((tipo) => (
                        <option key={tipo.valor} value={tipo.valor}>
                          {tipo.etiqueta}
                        </option>
                      ))}
                    </select>
                    <MensajeError id="registro-tipo-documento-error" mensaje={errores.tipoDocumento} />
                  </div>

                  {/* Número de documento */}
                  <div className="mb-3">
                    <label htmlFor="registro-numero-documento" className="form-label">
                      Número de documento
                    </label>
                    <input
                      id="registro-numero-documento"
                      name="numeroDocumento"
                      type="text"
                      inputMode="numeric"
                      className={claseCampo("numeroDocumento", "form-control")}
                      placeholder="Número de documento"
                      autoComplete="off"
                      value={datos.numeroDocumento}
                      onChange={manejarCambio}
                      aria-invalid={Boolean(errores.numeroDocumento)}
                      aria-describedby={errores.numeroDocumento ? "registro-numero-documento-error" : undefined}
                    />
                    <MensajeError id="registro-numero-documento-error" mensaje={errores.numeroDocumento} />
                  </div>

                  {/* Correo electrónico */}
                  <div className="mb-3">
                    <label htmlFor="registro-correo" className="form-label">
                      Correo electrónico
                    </label>
                    <input
                      id="registro-correo"
                      name="correo"
                      type="email"
                      className={claseCampo("correo", "form-control")}
                      placeholder="Correo electrónico"
                      autoComplete="email"
                      value={datos.correo}
                      onChange={manejarCambio}
                      aria-invalid={Boolean(errores.correo)}
                      aria-describedby={errores.correo ? "registro-correo-error" : undefined}
                    />
                    <MensajeError id="registro-correo-error" mensaje={errores.correo} />
                  </div>

                  {/* Número de teléfono */}
                  <div className="mb-3">
                    <label htmlFor="registro-telefono" className="form-label">
                      Número de teléfono
                    </label>
                    <input
                      id="registro-telefono"
                      name="telefono"
                      type="tel"
                      className={claseCampo("telefono", "form-control")}
                      placeholder="Número de teléfono"
                      autoComplete="tel"
                      value={datos.telefono}
                      onChange={manejarCambio}
                      aria-invalid={Boolean(errores.telefono)}
                      aria-describedby={errores.telefono ? "registro-telefono-error" : undefined}
                    />
                    <MensajeError id="registro-telefono-error" mensaje={errores.telefono} />
                  </div>

                  {/* Contraseña, con botón para mostrar u ocultar (README §14) */}
                  <div className="mb-4">
                    <label htmlFor="registro-contrasena" className="form-label">
                      Contraseña
                    </label>
                    <div className="position-relative">
                      <input
                        id="registro-contrasena"
                        name="contrasena"
                        type={verContrasena ? "text" : "password"}
                        className={claseCampo("contrasena", "form-control pe-5")}
                        placeholder="Contraseña"
                        autoComplete="new-password"
                        value={datos.contrasena}
                        onChange={manejarCambio}
                        aria-invalid={Boolean(errores.contrasena)}
                        aria-describedby={errores.contrasena ? "registro-contrasena-error" : undefined}
                      />
                      <button
                        type="button"
                        className="btn btn-icono registro-ver-contrasena position-absolute top-50 end-0 translate-middle-y me-1"
                        onClick={() => setVerContrasena((visible) => !visible)}
                        aria-label={verContrasena ? "Ocultar contraseña" : "Mostrar contraseña"}
                        aria-pressed={verContrasena}
                      >
                        <i
                          className={`bi ${verContrasena ? "bi-eye" : "bi-eye-slash"} se-icono-dorado`}
                          aria-hidden="true"
                        ></i>
                      </button>
                    </div>
                    <MensajeError id="registro-contrasena-error" mensaje={errores.contrasena} />
                  </div>

                  {/* Botón: ancho completo en móvil, centrado desde sm (README §12) */}
                  <div className="d-grid d-sm-flex justify-content-sm-center mb-3">
                    <button type="submit" className="btn btn-principal" disabled={enviando}>
                      {enviando ? "Registrando..." : "Registrarme"}
                    </button>
                  </div>

                  <p className="text-center small mb-0">
                    <Link to={RUTA_INICIAR_SESION}>
                      ¿Ya tienes cuenta? Inicia sesión aquí.
                    </Link>
                  </p>
                </form>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Registro;