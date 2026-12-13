import "./Hero.css";
import { useState } from "react";
import { motion } from "framer-motion";
import { animacionImagen } from "../animacionImagen";

function Hero() {
  const [explorarVisible, setExplorarVisible] = useState(false);

  return (
    <section className="hero" id="inicio">
      <div className="info-contenedor">
        <motion.div 
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7, ease: "easeOut" }} className="logo-titulo-contenedor">
          <motion.img
            {...animacionImagen}
            src="/logo_nahü_rojo.png"
            alt="Logo de NAHÜ"
          />
          <div
            className="subtitulo-contenedor"
          >
            <h5 className="subtitulo-hero">Transformo ideas en estrategias</h5>
            <h5 className="subtitulo-hero">que funcionan</h5>
          </div>
          <div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4 }}
            viewport={{ once: true }}
          >
            <a className="boton-hero" href="#contacto">
              Contame tu idea
            </a>
          </div>
        </motion.div>
        <motion.div
          {...animacionImagen}
          className="img-hero-contenedor"
        >
          <img className="img-hero" src="/M_logo.svg" alt="Imagen de Portada" />
        </motion.div>
      </div>
      <motion.div
        {...animacionImagen}
        className="img-hero-mobile"
        aria-hidden="true"
      >
        <div className="img-hero-mobile-lateral">
          <img src="/M_logo.svg" alt="" />
        </div>
        <div className="img-hero-mobile-inferior">
          <img src="/M_logo.svg" alt="" />
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        viewport={{ once: true }}
        className="explorar-contenedor"
        onAnimationComplete={() => setExplorarVisible(true)}
      >
        <a className="explorar-span" data-flotar={explorarVisible} href="#sobre-mi">
          Explorar{" "}
          <span className="flecha" aria-hidden="true">
            →
          </span>
        </a>
      </motion.div>
    </section>
  );
}

export default Hero;
