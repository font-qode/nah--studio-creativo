import { FaFacebook, FaInstagram, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import './Contacto.css';

function Contacto() {
    return (
        <section className="contacto" id="contacto" aria-labelledby="titulo-contacto">
            <div className="contacto-contenido">
                <h2 id="titulo-contacto" className="contacto-titulo">Contacto</h2>
                <ul className="contacto-lista">
                    <li>
                        <a className="contacto-enlace" href="https://www.instagram.com/na.hu_studiocreativo/">
                            <FaInstagram className="contacto-icono" aria-hidden="true" />
                            Instagram
                        </a>
                    </li>
                    <li>
                        <a className="contacto-enlace" href="https://www.facebook.com/">
                            <FaFacebook className="contacto-icono" aria-hidden="true" />
                            Facebook
                        </a>
                    </li>
                    <li>
                        <a className="contacto-enlace" href="https://www.linkedin.com/">
                            <FaLinkedin className="contacto-icono" aria-hidden="true" />
                            LinkedIn
                        </a>
                    </li>
                    <li>
                        <a className="contacto-enlace" href="https://www.whatsapp.com/">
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
