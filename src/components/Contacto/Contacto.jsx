import { FaEnvelope, FaInstagram, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import './Contacto.css';

function Contacto() {
    return (
        <section className="contacto" id="contacto" aria-labelledby="titulo-contacto">
            <div className="contacto-contenido">
                <h2 id="titulo-contacto" className="contacto-titulo">Contacto</h2>
                <ul className="contacto-lista">
                    <li>
                        <a className="contacto-enlace" href="https://www.instagram.com/na.hu_studiocreativo/" target="_blank" rel="noopener noreferrer">
                            <FaInstagram className="contacto-icono" aria-hidden="true" />
                            na.hu_studiocreativo
                        </a>
                    </li>
                    <li>
                        <a className="contacto-enlace" href="mailto:schattenhofermili@gmail.com">
                            <FaEnvelope className="contacto-icono" aria-hidden="true" />
                            schattenhofermili@gmail.com
                        </a>
                    </li>
                    <li>
                        <a className="contacto-enlace" href="https://www.linkedin.com/in/milagros-schattenhofer-998b082b5/" target="_blank" rel="noopener noreferrer">
                            <FaLinkedin className="contacto-icono" aria-hidden="true" />
                            Milagros Schattenhofer
                        </a>
                    </li>
                    <li>
                        <a className="contacto-enlace" href="https://wa.me/5493454930893?text=Hola%20Mili%2C%20vi%20tu%20portfolio%20y%20quer%C3%ADa%20hacerte%20una%20consulta." target="_blank" rel="noopener noreferrer">
                            <FaWhatsapp className="contacto-icono" aria-hidden="true" />
                            WhatsApp
                        </a>
                    </li>
                </ul>
            </div>
            <img className="contacto-telefono" src="/telefono.png" width="1024" height="1536" alt="" />
        </section>
    )
}

export default Contacto;
