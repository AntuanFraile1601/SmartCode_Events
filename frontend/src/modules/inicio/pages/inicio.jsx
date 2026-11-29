
import { Link } from "react-router-dom";

// Rutas existentes en los componentes compartidos aprobados
const RUTA_REGISTRO = "/registro";
const RUTA_CATALOGO = "/catalogo";

function Inicio({ sesionIniciada = false }) {
  return (
    <main>
      <section aria-label="Presentación">
        <div className="container py-4 py-md-5">
          <h1 className="visually-hidden">Elegancia en Eventos</h1>

          <div className="row align-items-center gy-4">
            {/* Imagen: arriba en móvil y a la izquierda desde md */}
            <div className="col-12 col-md-6">
              {/* Reemplazar por la imagen real cuando esté disponible */}
              <div className="se-imagen-vacia rounded-4 ratio ratio-4x3">
                <div className="d-flex align-items-center justify-content-center">
                  <i
                    className="bi bi-image display-1"
                    aria-hidden="true"
                  ></i>
                </div>
              </div>
            </div>

            {/* Descripción y botones */}
            <div className="col-12 col-md-6">
              <p>
                Cotiza tu evento con un asistente paso a paso, reserva tu fecha,
                paga en línea y sigue cada detalle de tu evento.
              </p>

              <p>Plataforma de Elegancia en Eventos, Bogotá D.C.</p>

              <div className="d-flex flex-wrap gap-2">
                {sesionIniciada ? (
                  // Pendiente: habilitar cuando se defina la ruta del Módulo 5
                  <button
                    type="button"
                    className="btn btn-principal"
                    disabled
                  >
                    Empezar a cotizar
                  </button>
                ) : (
                  <Link
                    to={RUTA_REGISTRO}
                    className="btn btn-principal"
                  >
                    Empezar a cotizar
                  </Link>
                )}

                <Link
                  to={RUTA_CATALOGO}
                  className="btn btn-secundario"
                >
                  Explorar catálogo
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Inicio;