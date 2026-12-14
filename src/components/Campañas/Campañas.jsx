import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import "./Campañas.css";
import { motion } from "framer-motion";
import { animacionTitulo } from "../animacionTitulo";
import { imagenesHoh, imagenesEasy, imagenesHba } from "../../data/imagenesCampañas";
import { LiaToggleOnSolid } from "react-icons/lia";
import { LiaToggleOffSolid } from "react-icons/lia";

const campañas = [
  { titulo: "¡HOH!", imagenes: imagenesHoh },
  { titulo: "EASY", imagenes: imagenesEasy, haciaIzquierda: true },
  { titulo: "HECHO EN BUENOS AIRES", imagenes: imagenesHba },
];

function Campañas() {
  const [movimientoActivo, setMovimientoActivo] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const filasRef = useRef(null);

  function alternarMovimiento() {
    const filas = Array.from(filasRef.current.querySelectorAll(".pista-campaña"), (pista) => {
      const contenedor = pista.parentElement;
      const anchoGrupo = pista.firstElementChild.getBoundingClientRect().width;
      const desplazamiento = movimientoActivo
        ? -new DOMMatrix(getComputedStyle(pista).transform).m41
        : contenedor.scrollLeft;

      return { pista, contenedor, fraccion: (desplazamiento % anchoGrupo) / anchoGrupo, anchoGrupo };
    });

    flushSync(() => setMovimientoActivo(!movimientoActivo));

    for (const { pista, contenedor, fraccion, anchoGrupo } of filas) {
      if (movimientoActivo) {
        contenedor.scrollLeft = fraccion * anchoGrupo;
      } else {
        const [animacion] = pista.getAnimations();
        const duracion = animacion.effect.getComputedTiming().duration;
        const haciaIzquierda = pista.dataset.haciaIzquierda === "true";
        animacion.currentTime = (haciaIzquierda ? fraccion : 1 - fraccion) * duracion;
      }
    }
  }

  return (
    <section className="campañas" id="campanas" data-movimiento-activo={movimientoActivo}>
      <div className="titulo-contenedor-campañas">
        <motion.h2 className="titulo-campañas" {...animacionTitulo}>Las ideas no se quedan quietas</motion.h2>
        <motion.p initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, ease: "easeOut" }}
  viewport={{ once: true, amount: 0.2 }} className="descripcion-campañas">
          En esta sección vas a encontrar campañas y acciones de comunicación
          desarrolladas para diferentes proyectos, donde la creatividad se
          convierte en contenido, piezas visuales y experiencias pensadas para
          conectar con cada audiencia
        </motion.p>
      </div>
      <div className="contennedor-campañas" ref={filasRef}>
        {campañas.map(({ titulo, imagenes, haciaIzquierda }) => (
          <div className="campaña-contenedor" key={titulo}>
            <motion.h3 className="titulo-campaña" {...animacionTitulo}>{titulo}</motion.h3>
            <div
              className="imagenes-contenedor-campañas"
              tabIndex={movimientoActivo ? undefined : 0}
              role="region"
              aria-label={titulo}
            >
              <div
                className="pista-campaña"
                data-hacia-izquierda={haciaIzquierda}
                style={{ "--duracion-campaña": `${imagenes.length * 6}s` }}
              >
                {[false, true].map((esCopia) => (
                  <div
                    className="grupo-imagenes-campaña"
                    key={String(esCopia)}
                    aria-hidden={esCopia ? true : undefined}
                  >
                    {imagenes.map(({ id, imagen }) => (
                      <div key={id} className="contenedor">
                        <img src={imagen} alt={esCopia ? "" : String(id)} loading="lazy" />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="boton-movimiento-contenedor">
        <span>Presioná para {movimientoActivo ? "desactivar" : "activar"} el movimiento</span>
        <button
          className="boton-movimiento-campañas"
          type="button"
          aria-label="Movimiento de campañas"
          aria-pressed={movimientoActivo}
          onClick={alternarMovimiento}
        >
          {movimientoActivo ? <LiaToggleOnSolid aria-hidden="true" /> : <LiaToggleOffSolid aria-hidden="true" />}
        </button>
      </div>
    </section>
  );
}

export default Campañas;
