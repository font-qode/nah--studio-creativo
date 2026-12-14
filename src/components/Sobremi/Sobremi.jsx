import "./Sobremi.css";
import { motion } from "framer-motion";
import { animacionTitulo } from "../animacionTitulo";

const animacionSobre = {
  initial: { opacity: 0, y: 35, rotate: -5 },
  whileInView: { opacity: 1, y: 0, rotate: 0 },
  transition: { duration: 0.7, ease: "easeOut" },
  viewport: { once: true, amount: 0.2 },
};

function Sobremi() {
  return (
    <section className="sobremi" id="sobre-mi">
      <motion.div className="titulo-contenedor" {...animacionTitulo}>
        <h2 className="titulo-regular">¡Hola, soy </h2>
        <h2 className="titulo-destacado"> MILI! </h2>
      </motion.div>
      <div className="textos-contenedor">
        <motion.p initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7, ease: "easeOut" }}
  viewport={{ once: true, amount: 0.2 }} className="texto-seccion">
          Me encanta armar estrategias de contenido, lanzar campañas que
          realmente funcionen y crear piezas creativas que conecten con la
          audiencia
        </motion.p>
        <motion.p initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7, ease: "easeOut" }}
  viewport={{ once: true, amount: 0.2 }} className="texto-seccion">
          Mi onda es comunicar de forma auténtica y efectiva: fortalecer la
          identidad de cada marca y hacer que se luzca en redes. Ofrezco un
          servicio integral que mezcla estrategia, creatividad y atención
          personalizada
        </motion.p>
        <motion.p initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7, ease: "easeOut" }}
  viewport={{ once: true, amount: 0.2 }} className="texto-seccion">
          Soy una comunicadora comprometida, orientada a resultados y siempre
          con ganas de encontrar nuevas formas de potenciar la presencia
          digital de las marcas con las que trabajo
        </motion.p>
      </div>
      <section className="info-educacion-contenedor" id="educacion" aria-labelledby="titulo-educacion">
        <motion.span className="titulo-educacion" id="titulo-educacion" {...animacionTitulo}>Educación</motion.span>
        <motion.ul initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7, ease: "easeOut" }}
  viewport={{ once: true, amount: 0.2 }} className="texto-educacion">
          <li>Licenciatura en comunicacion / ORIENTACION EN PUBLICIDAD (UBA)</li>
          <li>CURSO DE COMMUNITY MANAGER (CAPACITARTE - UBA)</li>
          <li>Curso de Comercio Electrónico (PLATAFORMAS GOOGLE Y SANTANDER ACADEMY)</li>
          <li>Curso de Google Analytics (UTN CURSOS)</li>
        </motion.ul>
      </section>

      <motion.span className="titulo-educacion titulo-educacion-media" {...animacionTitulo}>Lo que me mueve</motion.span>
      <div className="cartas-valores-contenedor">
        <motion.div className="carta-contenedor" {...animacionSobre}>
          <img className="imagen-carta" src="/carta.png" alt="" />
          <div className="contenido-carta">
            <motion.h4 className="titulo-valor" {...animacionTitulo}>Creatividad</motion.h4>
            <p className="texto-valor">
              Transformo ideas en conceptos visuales originales que comunican,
              inspiran y generan conexiones auténticas
            </p>
          </div>
        </motion.div>
        <motion.div className="carta-contenedor" {...animacionSobre}>
          <img className="imagen-carta" src="/carta.png" alt="" />
          <div className="contenido-carta">
            <motion.h4 className="titulo-valor" {...animacionTitulo}>Compromiso y calidad</motion.h4>
            <p className="texto-valor">
              Me involucro en cada proyecto con responsabilidad, atención y
              dedicación, construyendo relaciones de confianza con mis clientes
            </p>
          </div>
        </motion.div>
        <motion.div className="carta-contenedor" {...animacionSobre}>
          <img className="imagen-carta" src="/carta.png" alt="" />
          <div className="contenido-carta">
            <motion.h4 className="titulo-valor" {...animacionTitulo}>Estrategia</motion.h4>
            <p className="texto-valor">
              Cada decisión de diseño tiene un propósito. Construyendo marcas
              con dirección, coherencia y objetivos claros
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Sobremi;
