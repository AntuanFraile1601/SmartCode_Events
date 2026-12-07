import { useState } from "react";

function LoginPasswordField({ value, onChange, hasError = false }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="mb-1">
      <label className="form-label" htmlFor="login-contrasena">
        Contraseña
      </label>

      <div className="login-password-wrapper">
        <input
          className={`form-control login-password-input ${
            hasError ? "is-invalid" : ""
          }`}
          type={visible ? "text" : "password"}
          id="login-contrasena"
          name="contrasena"
          placeholder="Contraseña"
          autoComplete="current-password"
          value={value}
          onChange={onChange}
        />
        <button
          className="login-toggle se-icono-azul"
          type="button"
          onClick={() => setVisible((actual) => !actual)}
          aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"}
          aria-pressed={visible}
        >
          <i
            className={`bi ${visible ? "bi-eye" : "bi-eye-slash"}`}
            aria-hidden="true"
          ></i>
        </button>
      </div>

      {hasError && (
        <div className="invalid-feedback d-block">Ingresa tu contraseña</div>
      )}
    </div>
  );
}

export default LoginPasswordField;