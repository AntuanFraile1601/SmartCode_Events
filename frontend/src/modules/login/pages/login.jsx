import { useState } from "react";
import { Link } from "react-router-dom";
import LoginPasswordField from "../components/LoginPasswordField";
import "../styles/login.css";

// PENDIENTE: App.jsx solo define "/". Reemplazar por las rutas reales cuando existan.
const LOGIN_RUTAS = {
  olvidoContrasena: "#",
  registro: "/registro",
};

function Login() {
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [intentoEnvio, setIntentoEnvio] = useState(false);

  // Se activa cuando la autenticación falle. El mensaje flotante
  // "Correo o contraseña incorrectos" lo implementa otro integrante.
  // eslint-disable-next-line no-unused-vars
  const [credencialesInvalidas, setCredencialesInvalidas] = useState(false);

  const correoVacio = intentoEnvio && correo.trim() === "";
  const contrasenaVacia = intentoEnvio && contrasena === "";

  const handleSubmit = (evento) => {
    evento.preventDefault();
    setIntentoEnvio(true);
    setCredencialesInvalidas(false);

    if (correo.trim() === "" || contrasena === "") return;

    // PENDIENTE: conectar con el servicio de autenticación documentado.
    // Si la respuesta es incorrecta: setCredencialesInvalidas(true);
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