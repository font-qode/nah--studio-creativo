import { motion, useReducedMotion } from "framer-motion";
import { animacionImagen } from "../animacionImagen";
import { animacionTitulo } from "../animacionTitulo";
import { FaEnvelope, FaInstagram, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import './Contacto.css';

const variantesLista = {
    visible: { transition: { staggerChildren: 0.1 } },
};

const variantesEnlace = {
    oculto: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

function Contacto() {
    const reducirMovimiento = useReducedMotion();

    return (
        <section className="contacto" id="contacto" aria-labelledby="titulo-contacto">
            <div className="contacto-contenido">
                <motion.h2 id="titulo-contacto" className="contacto-titulo" {...animacionTitulo}>Contacto</motion.h2>
                <motion.ul
                    className="contacto-lista"
                    initial={reducirMovimiento ? false : "oculto"}
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={variantesLista}
                >
                    <motion.li variants={variantesEnlace}>
                        <a className="contacto-enlace" href="https://wa.me/5493454930893?text=Hola%20Mili%2C%20vi%20tu%20portfolio%20y%20quer%C3%ADa%20hacerte%20una%20consulta." target="_blank" rel="noopener noreferrer">
                            <FaWhatsapp className="contacto-icono" aria-hidden="true" />
                            WhatsApp
                        </a>
                    </motion.li>
                    <motion.li variants={variantesEnlace}>
                        <a className="contacto-enlace" href="https://www.instagram.com/na.hu_studiocreativo/" target="_blank" rel="noopener noreferrer">
                            <FaInstagram className="contacto-icono" aria-hidden="true" />
                            na.hu_studiocreativo
                        </a>
                    </motion.li>
                    <motion.li variants={variantesEnlace}>
                        <a className="contacto-enlace" href="mailto:schattenhofermili@gmail.com">
                            <FaEnvelope className="contacto-icono" aria-hidden="true" />
                            schattenhofermili@gmail.com
                        </a>
                    </motion.li>
                    <motion.li variants={variantesEnlace}>
                        <a className="contacto-enlace" href="https://www.linkedin.com/in/milagros-schattenhofer-998b082b5/" target="_blank" rel="noopener noreferrer">
                            <FaLinkedin className="contacto-icono" aria-hidden="true" />
                            Milagros Schattenhofer
                        </a>
                    </motion.li>
                </motion.ul>
            </div>
            <motion.img {...animacionImagen} className="contacto-telefono" src="/telefono.png" width="1024" height="1536" alt="" />
        </section>
    )
}

export default Contacto;
