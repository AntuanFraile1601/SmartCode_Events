import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import LoginPasswordField from "../components/LoginPasswordField";
import { iniciarSesion } from "../../../services/authService";
import "../styles/login.css";

// PENDIENTE: App.jsx solo define "/". Reemplazar por las rutas reales cuando existan.
const LOGIN_RUTAS = {
  olvidoContrasena: "#",
  registro: "/registro",
  inicioAdmin: "/inicio-admin",
  inicioCliente: "/",
};

// Identificadores de rol, tomados de la colección "roles" de db.json:
// { id_rol: 1, nombre_rol: "Administrador" } y { id_rol: 2, nombre_rol: "Cliente" }
const ID_ROL_ADMINISTRADOR = 1;
const ID_ROL_CLIENTE = 2;

function Login({ onLoginExitoso }) {
  const navigate = useNavigate();
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [intentoEnvio, setIntentoEnvio] = useState(false);

  // Se activa cuando la autenticación falle. El mensaje flotante
  // "Correo o contraseña incorrectos" lo implementa otro integrante.
  // eslint-disable-next-line no-unused-vars
  const [credencialesInvalidas, setCredencialesInvalidas] = useState(false);

  // Mensaje de error para fallos distintos a credenciales incorrectas.
  const [mensajeError, setMensajeError] = useState("");

  // Datos del usuario devuelto por el servidor tras autenticarse.
  const [usuarioAutenticado, setUsuarioAutenticado] = useState(null);

  const correoVacio = intentoEnvio && correo.trim() === "";
  const contrasenaVacia = intentoEnvio && contrasena === "";

  const handleSubmit = async (evento) => {
    evento.preventDefault();
    setIntentoEnvio(true);
    setCredencialesInvalidas(false);
    setMensajeError("");
    setUsuarioAutenticado(null);

    if (correo.trim() === "" || contrasena === "") return;

    try {
      const resultado = await iniciarSesion(correo, contrasena);

      if (!resultado.exito) {
        if (resultado.tipoError === "credencialesInvalidas") {
          // El mensaje flotante lo implementará otro integrante.
          setCredencialesInvalidas(true);
        } else {
          setMensajeError(resultado.mensaje);
        }
        return;
      }

      const usuario = resultado.usuario;
      setUsuarioAutenticado(usuario);

      // Elegir la ruta según el rol que devolvió el backend.
      let ruta = null;
      if (usuario.id_rol === ID_ROL_ADMINISTRADOR) {
        ruta = LOGIN_RUTAS.inicioAdmin;
      } else if (usuario.id_rol === ID_ROL_CLIENTE) {
        ruta = LOGIN_RUTAS.inicioCliente;
      }

      if (ruta === null) {
        setMensajeError("No se reconoce el rol del usuario.");
        return;
      }

      // Avisar a App.jsx del usuario autenticado y navegar.
      onLoginExitoso(usuario, resultado.token);
      navigate(ruta);
    } catch (error) {
      setMensajeError(
        "No fue posible iniciar sesión. Inténtalo nuevamente."
      );
    }
  };

  return (
    <main className="login-page d-flex align-items-center justify-content-center px-3 py-4">
      <section className="card login-card w-100" aria-labelledby="login-titulo">
        <div className="card-body p-4">
          <div
            className="se-imagen-vacia login-logo d-flex align-items-center justify-content-center mb-3"
            aria-hidden="true"
          >
            {/* PENDIENTE: reemplazar por el logo institucional */}
            <i className="bi bi-image"></i>
          </div>

          <h1 className="se-titulo h4 text-center mb-1" id="login-titulo">
            Iniciar Sesión
          </h1>
          <p className="se-subtitulo small text-center mb-4">
            Ingresa a tu cuenta para continuar
          </p>

          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <label className="form-label" htmlFor="login-correo">
                Correo electrónico
              </label>
              <input
                className={`form-control ${correoVacio ? "is-invalid" : ""}`}
                type="email"
                id="login-correo"
                name="correo"
                placeholder="Correo Electronico"
                autoComplete="email"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
              />
              {correoVacio && (
                <div className="invalid-feedback d-block">
                  Ingresa tu correo electrónico
                </div>
              )}
            </div>

            <LoginPasswordField
              value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
              hasError={contrasenaVacia}
            />

            <Link
              className="login-link-forgot small d-inline-block"
              to={LOGIN_RUTAS.olvidoContrasena}
            >
              ¿Olvidaste tu contraseña?
            </Link>

            <div className="text-center mt-4">
              <button className="btn btn-principal px-4" type="submit">
                Iniciar Sesión
              </button>
            </div>
          </form>

          <p className="text-center small mt-3 mb-0">
            <Link to={LOGIN_RUTAS.registro}>
              ¿No tienes cuenta? Regístrate aquí
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}

export default Login;