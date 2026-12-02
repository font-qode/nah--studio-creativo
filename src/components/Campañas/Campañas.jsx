import "./Campañas.css";
import { imagenesHoh } from "../../data/imagenesCampañas";
import { imagenesEasy } from "../../data/imagenesCampañas";
import { imagenesHba } from "../../data/imagenesCampañas";

function Campañas() {
  return (
    <section className="campañas" id="campanas">
      <div className="titulo-contenedor-campañas">
        <h2 className="titulo-campañas">Las ideas no se quedan quietas.</h2>
        <p className="descripcion-campañas">
          En esta sección vas a encontrar campañas y acciones de comunicación
          desarrolladas para diferentes proyectos, donde la creatividad se
          convierte en contenido, piezas visuales y experiencias pensadas para
          conectar con cada audiencia.
        </p>
      </div>
      <div className="contennedor-campañas">
        <div className="campaña-contenedor">
        <h3 className="titulo-campaña">¡HOH!</h3>
        <div className="imagenes-contenedor-campañas">
            {imagenesHoh.map((campaña) => (      
          <div key={campaña.id} className="contenedor">
                <img src={campaña.imagen} alt={campaña.id} loading="lazy" />
          </div>
            ))}
        </div>
      </div>
      <div className="campaña-contenedor">
        <h3 className="titulo-campaña">EASY</h3>
        <div className="imagenes-contenedor-campañas">
          {imagenesEasy.map((campaña) => (      
          <div key={campaña.id} className="contenedor">
                <img src={campaña.imagen} alt={campaña.id} loading="lazy" />
          </div>
            ))}
        </div>
      </div>
      <div className="campaña-contenedor">
        <h3 className="titulo-campaña">HECHO EN BUENOS AIRES</h3>
        <div className="imagenes-contenedor-campañas">
          {imagenesHba.map((campaña) => (      
          <div key={campaña.id} className="contenedor">
                <img src={campaña.imagen} alt={campaña.id} loading="lazy" />
          </div>
            ))}
        </div>
      </div>
      </div>
    </section>
  );
}

export default Campañas;
