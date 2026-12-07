function InicioAdmin({ usuario }) {
  // Si todavía no hay un usuario autenticado, no mostramos nada.
  if (!usuario) {
    return null;
  }

  // El backend ya envía el nombre y el rol dentro del objeto "usuario".
  return (
    <main>
      <h1>Bienvenido, {usuario.nombre_completo}</h1>
      <p>Rol: {usuario.nombre_rol}</p>
    </main>
  );
}

export default InicioAdmin;