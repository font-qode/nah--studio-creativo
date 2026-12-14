import "./Community.css";
import { motion } from "framer-motion";
import { animacionTitulo } from "../animacionTitulo";

function Community() {
  return (
    <section className="community" id="community">
      <div className="trabajos-community-contenedor bloque-worldskills">
        <div className="fondo-community" aria-hidden="true" />
        <div className="info-community-contenedor">
          <motion.h2 className="titulo-community" {...animacionTitulo}>
            WORLDSKILLS ARGENTINA
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.2 }}
            className="descripcion-1-community"
          >
            Como Community Manager de WorldSkills Argentina, trabajo en la
            comunicación digital de una organización que impulsa el talento, las
            habilidades profesionales y la formación de nuevas generaciones
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.2 }}
            className="descripcion-2-community"
          >
            Desde la estrategia de contenidos hasta la creación de piezas
            visuales y la cobertura de actividades, mi trabajo busca transformar
            todo lo que sucede detrás de cada competencia en contenido que
            conecte, informe e inspire
          </motion.p>
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.2 }}
            href="https://www.instagram.com/worldskillsargentina/"
            target="_blank"
            rel="noopener noreferrer"
            className="boton-community"
          >
            {" "}
            Mas información{" "}
          </motion.a>
        </div>
      </div>
      <div className="trabajos-community-contenedor bloque-el-obrador">
        <div className="fondo-community" aria-hidden="true" />
        <div className="info-community-contenedor">
          <motion.h2 className="titulo-community" {...animacionTitulo}>
            EL OBRADOR
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.2 }}
            className="descripcion-1-community"
          >
            Actualmente me desempeño como Community Manager de El Obrador, un
            centro creativo que reúne espacios de producción, con estudios de
            streaming, podcast y auditorio para desarrollar proyectos y generar
            contenido
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.2 }}
            className="descripcion-2-community"
          >
            Desde mi rol, trabajo en la comunicación integral del espacio,
            combinando estrategia, creatividad y producción para mostrar todo lo
            que sucede dentro de El Obrador y conectar con la audiencia
          </motion.p>
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.2 }}
            href="https://www.instagram.com/elobradorcc/"
            target="_blank"
            rel="noopener noreferrer"
            className="boton-community"
          >
            {" "}
            Mas información{" "}
          </motion.a>
        </div>
      </div>
      <div className="trabajos-community-contenedor bloque-escuela-vecinos">
        <div
          className="fondo-community fondo-escuela-vecinos"
          aria-hidden="true"
        >
          <img src="/ev.jpeg" alt="" />
        </div>
        <div className="info-community-contenedor">
          <motion.h2 className="titulo-community" {...animacionTitulo}>
            ESCUELA DE VECINOS
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.2 }}
            className="descripcion-1-community"
          >
            Escuela de Vecinos es un programa educativo de Fundación Éforo que
            promueve la participación social, cívica y política de jóvenes
            estudiantes, invitándolos a involucrarse en las problemáticas de su
            comunidad y desarrollar propuestas para generar cambios
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.2 }}
            className="descripcion-2-community"
          >
            A través de las coberturas de sus actividades y encuentros, mi
            trabajo consiste en registrar, comunicar y dar visibilidad a cada
            experiencia, poniendo en primer plano a sus protagonistas y las
            ideas que construyen
          </motion.p>
        </div>
      </div>
    </section>
  );
}

export default Community;
