import "./Trabajos.css";
import { useRef, useState } from "react";
import { imagenesTrabajos } from "../../data/imaganesTrabajos";

function Trabajos() {
  const [mostrarTodas, setMostrarTodas] = useState(false);
  const [trabajoAbierto, setTrabajoAbierto] = useState(null);
  const visorRef = useRef(null);

  const imagenesVisibles = mostrarTodas
    ? imagenesTrabajos
    : imagenesTrabajos.slice(0, 9);
  return (
    <section className="trabajos">
      <div className="titulo-trabajos-contenedor">
        <p className="titulo-trabajos">Las ideas están para</p>
        <h2 className="titulo-2-trabajos">hacerlas realidad.</h2>
      </div>
      <div className="info-contenedor-trabajos">
        <p className="span-trabajos">Conocé lo que hago</p>
        <h3 className="subtitulo-trabajos">Marcas con personalidad propia</h3>
        <p className="texto-1">
          Hay negocios que tienen mucho para ofrecer, pero todavía no
          encontraron cómo mostrarlo.{" "}
        </p>
        <p className="texto-2">
          Mi trabajo es darles una identidad visual que los represente y los
          ayude a diferenciarse.
        </p>
        <p className="texto-3">
          Desde la elección de tipografías y paletas de colores hasta los
          recursos gráficos y el estilo visual, cada detalle está pensado para
          construir una marca con esencia propia
        </p>
      </div>
      <div className="trabajos-galeria">
        {imagenesVisibles.map((trabajo) => (
          <button
            key={trabajo.id}
            type="button"
            className="trabajos-miniatura"
            aria-label={`Ver trabajo ${trabajo.id + 1}`}
            aria-haspopup="dialog"
            onClick={() => {
              setTrabajoAbierto(trabajo);
              visorRef.current.showModal();
            }}
          >
            <img src={trabajo.imagen} alt="" loading="lazy" />
          </button>
        ))}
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
      <button
        type="button"
        className="trabajos-boton"
        aria-expanded={mostrarTodas}
        onClick={() => setMostrarTodas(!mostrarTodas)}
      >
        {mostrarTodas ? "Ver menos" : "Ver todos los trabajos"}
      </button>
    </section>
  );
}

export default Trabajos;
