import "./Navbar.css";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

// Identificador de rol, tomado de la colección "roles" de db.json
// ({ id_rol: 1, nombre_rol: "Administrador" }).
const ID_ROL_ADMINISTRADOR = 1;

// Opciones PROVISIONALES del administrador (solo para pruebas, hasta que
// exista el diseño definitivo). "ruta: null" significa que todavía no hay una
// ruta definida: se muestra el elemento pero no navega.
const OPCIONES_ADMIN = [
  { texto: "Categoría", ruta: null },
  { texto: "Disponibilidad", ruta: "/disponibilidad" }, // misma ruta que ya usa el Navbar
  { texto: "Cotizaciones", ruta: null },
  { texto: "Reservas", ruta: null },
  { texto: "Pagos", ruta: null },
  { texto: "Gestión de empleados", ruta: null },
];

function Navbar({ usuario = null, onCerrarSesion }) {
  const navigate = useNavigate();
  const [menuPerfilAbierto, setMenuPerfilAbierto] = useState(false);
  const perfilRef = useRef(null);

  // La sesión se deduce del usuario recibido por props (sin duplicar estado).
  const sesionIniciada = usuario !== null;
  const esAdministrador =
    sesionIniciada && usuario.id_rol === ID_ROL_ADMINISTRADOR;

  // Con el menú abierto: se cierra al tocar/hacer clic fuera o con Escape.
  useEffect(() => {
    if (!menuPerfilAbierto) return undefined;

    const cerrarSiClicFuera = (evento) => {
      if (perfilRef.current && !perfilRef.current.contains(evento.target)) {
        setMenuPerfilAbierto(false);
      }
    };
    const cerrarConEscape = (evento) => {
      if (evento.key === "Escape") setMenuPerfilAbierto(false);
    };

    document.addEventListener("pointerdown", cerrarSiClicFuera);
    document.addEventListener("keydown", cerrarConEscape);
    return () => {
      document.removeEventListener("pointerdown", cerrarSiClicFuera);
      document.removeEventListener("keydown", cerrarConEscape);
    };
  }, [menuPerfilAbierto]);

  const manejarCerrarSesion = () => {
    setMenuPerfilAbierto(false); // 1. cerrar el desplegable
    onCerrarSesion(); //            2. eliminar el usuario del estado de App
    navigate("/"); //               3. volver a Inicio
  };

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

              {/* Ícono de perfil: abre un menú pequeño con el nombre y "Cerrar sesión" */}
              <div className="se-perfil" ref={perfilRef}>
                <button
                  type="button"
                  className="btn btn-icono"
                  aria-label="Mi Perfil"
                  aria-expanded={menuPerfilAbierto}
                  aria-controls="menuPerfil"
                  onClick={() => setMenuPerfilAbierto((abierto) => !abierto)}
                >
                  <i className="bi bi-person-circle se-icono-dorado" aria-hidden="true"></i>
                </button>

                {menuPerfilAbierto && (
                  <div className="se-perfil-menu" id="menuPerfil">
                    <p className="se-perfil-menu-nombre">{usuario.nombre_completo}</p>
                    <button
                      type="button"
                      className="se-perfil-menu-accion"
                      onClick={manejarCerrarSesion}
                    >
                      Cerrar sesión
                    </button>
                  </div>
                )}
              </div>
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
              {esAdministrador ? (
                // Administrador: opciones provisionales
                OPCIONES_ADMIN.map(({ texto, ruta }) => (
                  <li key={texto}>
                    {ruta ? (
                      <NavLink to={ruta} className="btn btn-secundario">{texto}</NavLink>
                    ) : (
                      <button
                        type="button"
                        className="btn btn-secundario"
                        aria-disabled="true"
                        title="Opción provisional: aún sin ruta definida"
                      >
                        {texto}
                      </button>
                    )}
                  </li>
                ))
              ) : (
                <>
                  <li><NavLink to="/catalogo" className="btn btn-secundario">Catálogo</NavLink></li>
                  <li><NavLink to="/disponibilidad" className="btn btn-secundario">Disponibilidad</NavLink></li>

                  {sesionIniciada ? (
                    <>
                      <li><NavLink to="/mis-cotizaciones" className="btn btn-secundario">Mis Cotizaciones</NavLink></li>
                      <li><NavLink to="/mis-reservas" className="btn btn-secundario">Mis Reservas</NavLink></li>
                      <li><NavLink to="/mis-pagos" className="btn btn-secundario">Mis Pagos</NavLink></li>
                    </>
                  ) : (
                    <li><NavLink to="/login" className="btn btn-secundario">Iniciar Sesión</NavLink></li>
                  )}
                </>
              )}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;