import "./Navbar.css";
import { Link, NavLink } from "react-router-dom";

function Navbar({ sesionIniciada = false }) {
  return (
    <nav className="navbar navbar-expand-lg se-navbar" aria-label="Navegación principal">
      <div className="container-fluid">
        {/* Logo: lleva a Inicio */}
        <Link to="/" className="navbar-brand order-lg-1">
          <span className="se-imagen-vacia d-inline-flex align-items-center rounded px-3 py-1">
            <i className="bi bi-image" aria-hidden="true"></i>
          </span>
          <span className="visually-hidden">Elegancia en Eventos, ir a Inicio</span>
        </Link>

        {/* Lo que siempre queda visible: Registrarse o íconos, y el botón del menú */}
        <div className="d-flex align-items-center gap-2 ms-auto ms-lg-0 order-lg-3">
          {sesionIniciada ? (
            <>
              <Link to="/notificaciones" className="btn btn-icono" aria-label="Notificaciones">
                <i className="bi bi-bell se-icono-dorado" aria-hidden="true"></i>
              </Link>
              <Link to="/mensajes" className="btn btn-icono" aria-label="Mensajes">
                <i className="bi bi-chat-square se-icono-dorado" aria-hidden="true"></i>
              </Link>
              <Link to="/perfil" className="btn btn-icono" aria-label="Mi Perfil">
                <i className="bi bi-person-circle se-icono-dorado" aria-hidden="true"></i>
              </Link>
            </>
          ) : (
            <Link to="/registro" className="btn btn-principal">Registrarse</Link>
          )}

          <button
            type="button"
            className="btn btn-icono d-lg-none"
            data-bs-toggle="offcanvas"
            data-bs-target="#menuNavbar"
            aria-controls="menuNavbar"
            aria-label="Abrir menú"
          >
            <i className="bi bi-list se-icono-azul" aria-hidden="true"></i>
          </button>
        </div>

        {/* Botones de navegación: menú desplegable en móvil, en línea desde lg */}
        <div className="offcanvas offcanvas-end order-lg-2 ms-lg-auto" tabIndex="-1" id="menuNavbar">
          <div className="offcanvas-header justify-content-end">
            <button type="button" className="btn btn-icono" data-bs-dismiss="offcanvas" aria-label="Cerrar menú">
              <i className="bi bi-x-lg se-icono-azul" aria-hidden="true"></i>
            </button>
          </div>

          <div className="offcanvas-body">
            <ul className="navbar-nav flex-grow-1 justify-content-lg-end align-items-lg-center gap-2">
              <li><NavLink to="/catalogo" className="btn btn-secundario">Catálogo</NavLink></li>
              <li><NavLink to="/disponibilidad" className="btn btn-secundario">Disponibilidad</NavLink></li>

              {sesionIniciada ? (
                <>
                  <li><NavLink to="/mis-cotizaciones" className="btn btn-secundario">Mis Cotizaciones</NavLink></li>
                  <li><NavLink to="/mis-reservas" className="btn btn-secundario">Mis Reservas</NavLink></li>
                  <li><NavLink to="/mis-pagos" className="btn btn-secundario">Mis Pagos</NavLink></li>
                </>
              ) : (
                <li><NavLink to="/iniciar-sesion" className="btn btn-secundario">Iniciar Sesión</NavLink></li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;