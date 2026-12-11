import { useState } from "react";
function InicioAdmin({ usuario, token }) 
{
    const [formulario, setFormulario] = useState({
    nombre_completo: "",
    tipo_documento: "",
    numero_documento: "",
    correo_electronico: "",
    telefono: "",
    contrasena: "",
    id_rol: "3"

  });

    const manejarCambio = (evento) => {
    const { name, value } = evento.target;

    setFormulario(
      {
      ...formulario,
      [name]: value
    });
  };

    const crearUsuario = async (evento) => {
    evento.preventDefault();

    try {
      const respuesta = await fetch("http://localhost:3001/usuarios-internos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formulario)
      });

      const datos = await respuesta.json();

      if (!respuesta.ok) 
      {
        alert(datos.mensaje || "No se pudo crear el usuario.");
        return;
      }

      alert("Usuario creado correctamente.");

      setFormulario
      ({
        nombre_completo: "",
        tipo_documento: "",
        numero_documento: "",
        correo_electronico: "",
        telefono: "",
        contrasena: "",
        id_rol: "3"
      });

    } catch (error) 
    {
      alert("No fue posible conectar con el servidor.");
    }
  };

  // Si todavía no hay un usuario autenticado, no mostramos nada.
  if (!usuario) {
    return null;
  }

  // El backend ya envía el nombre y el rol dentro del objeto "usuario".
  return (

  <main className="container py-4">
    <h1>Bienvenido, {usuario.nombre_completo} </h1>
    <p>Rol: {usuario.nombre_rol} </p>

    <hr/>

    <h2>Crear usuario interno</h2>

    <form onSubmit={crearUsuario}>

    <div className="mb-3">
      
        <label className="form-label"> Nombre completo </label>

        <input
        className="form-control"
        type="text"
        name="nombre_completo"
        value={formulario.nombre_completo}
        onChange={manejarCambio}
        required/>

    </div>

    <div className="mb-3">

      <label className="form-label">Tipo de documento</label>

      <select
      className="form-select"
      name="tipo_documento"
      value={formulario.tipo_documento}
      onChange={manejarCambio}
      required>
      <option value=""> Selecciona un documento </option>
      <option value="cédula de ciudadanía"> Cedula de ciudadania </option>
      <option value="tarjeta de identidad"> Tarjeta de identidad </option>
      <option value="cédula de extranjería"> Cedula de extranjeria </option>
      </select>

    </div> 

    <div className="mb-3">

      <label className="form-label">Número de documento</label>

      <input
      className="form-control"
      type="text"
      name="numero_documento"
      value={formulario.numero_documento}
      onChange={manejarCambio}
      required/>

    </div>   

    <div className="mb-3">

      <label className="form-label">Correo electrónico</label>

      <input
      className="form-control"
      type="email"
      name="correo_electronico"
      value={formulario.correo_electronico}
      onChange={manejarCambio}
      required/>

    </div>

    <div className="mb-3">

      <label className="form-label">Teléfono</label>

      <input
      className="form-control"
      type="tel"
      name="telefono"
      value={formulario.telefono}
      onChange={manejarCambio}
      required/>

    </div>

    <div className="mb-3">

      <label className="form-label">Contraseña</label>

      <input
      className="form-control"
      type="password"
      name="contrasena"
      value={formulario.contrasena}
      onChange={manejarCambio}
      required/>

    </div>

    <div className="mb-3">

      <label className="form-label">Rol del empleado</label>

      <select
      className="form-select"
      name="id_rol"
      value={formulario.id_rol}
      onChange={manejarCambio}
      required>
      <option value="3">Financiero/Contable</option>
      <option value="4">Atención al Cliente</option>
      <option value="5">Logística</option>

      </select>

    </div>

      <button className="btn btn-primary" type="submit"> Crear usuario </button>
    </form>
  </main>
);
}

export default InicioAdmin;