import "./Trabajos.css";
import { useRef, useState } from "react";
import { imagenesTrabajos } from "../../data/imaganesTrabajos";

const posiciones = [-2, 2, -1, 1, 0];

function Trabajos() {
  const [trabajoActivo, setTrabajoActivo] = useState(0);
  const [trabajoAbierto, setTrabajoAbierto] = useState(null);
  const visorRef = useRef(null);

  function obtenerIndice(posicion) {
    const cantidad = imagenesTrabajos.length;
    return (trabajoActivo + posicion + cantidad) % cantidad;
  }

  function abrirTrabajo(trabajo) {
    setTrabajoAbierto(trabajo);
    visorRef.current.showModal();
  }

  return (
    <section className="trabajos" id="trabajos">
      <h2 className="titulo-contenedor">
        <span className="titulo-regular">Las ideas están para</span>
        <span className="titulo-destacado">hacerlas realidad</span>
      </h2>
      <div className="textos-contenedor">
        <div className="span-conocer-trabajos-contenedor">
          <p className="texto-seccion conoce-trabajos">Conocé lo que hago</p>
          <h3 className="subtitulo-seccion">Marcas con personalidad propia</h3>
        </div>
        <p className="texto-seccion">
          Hay negocios que tienen mucho para ofrecer, pero todavía no
          encontraron cómo mostrarlo{" "}
        </p>
        <p className="texto-seccion">
          Mi trabajo es darles una identidad visual que los represente y los
          ayude a diferenciarse
        </p>
        <p className="texto-seccion">
          Desde la elección de tipografías y paletas de colores hasta los
          recursos gráficos y el estilo visual, cada detalle está pensado para
          construir una marca con esencia propia
        </p>
      </div>
      <div
        className="trabajos-galeria"
        role="region"
        aria-label="Galería de trabajos"
      >
        <div className="trabajos-escenario">
          {posiciones.map((posicion) => {
            const indice = obtenerIndice(posicion);
            const trabajo = imagenesTrabajos[indice];
            const esActivo = posicion === 0;

            return (
              <button
                key={trabajo.id}
                type="button"
                className="trabajos-tarjeta"
                data-posicion={posicion}
                aria-label={`${esActivo ? "Ampliar" : "Seleccionar"} trabajo ${trabajo.id + 1}`}
                aria-haspopup={esActivo ? "dialog" : undefined}
                tabIndex={esActivo ? 0 : -1}
                onClick={() =>
                  esActivo ? abrirTrabajo(trabajo) : setTrabajoActivo(indice)
                }
              >
                <img src={trabajo.imagen} alt="" loading="lazy" />
                {esActivo && (
                  <span className="trabajos-ampliar" aria-hidden="true">
                    ⤢
                  </span>
                )}
              </button>
            );
          })}
        </div>
        <div className="trabajos-navegacion">
          <button
            type="button"
            aria-label="Trabajo anterior"
            onClick={() => setTrabajoActivo(obtenerIndice(-1))}
          >
            ←
          </button>
          <span aria-live="polite">
            Trabajo {trabajoActivo + 1} de {imagenesTrabajos.length}
          </span>
          <button
            type="button"
            aria-label="Trabajo siguiente"
            onClick={() => setTrabajoActivo(obtenerIndice(1))}
          >
            →
          </button>
        </div>
      </div>
      <dialog
        ref={visorRef}
        className="trabajos-visor"
        aria-label="Vista ampliada del trabajo"
        onClose={() => setTrabajoAbierto(null)}
        onClick={(evento) => {
          if (evento.target === evento.currentTarget) {
            evento.currentTarget.close();
          }
        }}
      >
        <button
          type="button"
          className="trabajos-cerrar"
          aria-label="Cerrar imagen"
          onClick={() => visorRef.current.close()}
        >
          ×
        </button>
        {trabajoAbierto && (
          <img
            src={trabajoAbierto.imagen}
            alt={`Trabajo ${trabajoAbierto.id + 1}`}
          />
        )}
      </dialog>
    </section>
  );
}

export default Trabajos;
