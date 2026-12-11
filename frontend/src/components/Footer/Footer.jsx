import "./Footer.css";

import { Link } from "react-router-dom";

// Identificador de rol, tomado de la colección "roles" de db.json
// ({ id_rol: 1, nombre_rol: "Administrador" }).
const ID_ROL_ADMINISTRADOR = 1;

// Opciones PROVISIONALES del administrador (las mismas que en el Navbar).
// "ruta: null" significa que todavía no hay una ruta definida: se muestra el
// texto pero no navega.
const OPCIONES_ADMIN = [
  { texto: "Categoría", ruta: null },
  { texto: "Disponibilidad", ruta: "/disponibilidad" }, // misma ruta que ya usa el Footer
  { texto: "Cotizaciones", ruta: null },
  { texto: "Reservas", ruta: null },
  { texto: "Pagos", ruta: null },
  { texto: "Gestión de empleados", ruta: null },
];

function Footer({ usuario = null }) {
  // La sesión se deduce del usuario recibido por props (sin duplicar estado).
  const sesionIniciada = usuario !== null;
  const esAdministrador =
    sesionIniciada && usuario.id_rol === ID_ROL_ADMINISTRADOR;

  return (
    <footer className="se-footer">
      <div className="container py-4">
        <div className="row gy-4">
          {/* Columna 1: Marca (solo texto) */}
          <div className="col-12 col-md-4">
            <h2 className="se-titulo">{/* Pendiente: nombre de la empresa */}</h2>
            <p>{/* Pendiente: descripción breve */}</p>
          </div>

          {/* Columna 2: Enlaces rápidos */}
          <div className="col-12 col-md-4">
            <h2 className="se-titulo">Enlaces rápidos</h2>
            <nav aria-label="Enlaces rápidos">
              <ul className="list-unstyled mb-0">
                {esAdministrador ? (
                  // Administrador: opciones provisionales
                  OPCIONES_ADMIN.map(({ texto, ruta }) => (
                    <li key={texto}>
                      {ruta ? (
                        <Link to={ruta}>{texto}</Link>
                      ) : (
                        <span
                          aria-disabled="true"
                          title="Opción provisional: aún sin ruta definida"
                        >
                          {texto}
                        </span>
                      )}
                    </li>
                  ))
                ) : (
                  <>
                    <li><Link to="/catalogo">Catálogo</Link></li>
                    <li><Link to="/disponibilidad">Disponibilidad</Link></li>

                    {sesionIniciada ? (
                      <>
                        <li><Link to="/mis-reservas">Mis Reservas</Link></li>
                        <li><Link to="/perfil">Mi Perfil</Link></li>
                      </>
                    ) : (
                      <>
                        <li><Link to="/login">Iniciar Sesión</Link></li>
                        <li><Link to="/registro">Registrarse</Link></li>
                      </>
                    )}
                  </>
                )}
              </ul>
            </nav>
          </div>

          {/* Columna 3: Contacto */}
          <div className="col-12 col-md-4">
            <h2 className="se-titulo">Contacto</h2>
            <address className="mb-0">
              <dl className="mb-0">
                <dt>Ubicación</dt>
                <dd>{/* Pendiente: dato definido por la empresa */}</dd>
                <dt>Teléfono</dt>
                <dd>{/* Pendiente: dato definido por la empresa */}</dd>
                <dt>Correo</dt>
                <dd>{/* Pendiente: dato definido por la empresa */}</dd>
              </dl>
            </address>
          </div>
        </div>

        {/* Línea inferior: divisor y copyright */}
        <hr className="se-divisor my-4" />
        <p className="se-copyright text-center mb-0">
          © 2026 Elegancia en Eventos. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}

export default Footer;