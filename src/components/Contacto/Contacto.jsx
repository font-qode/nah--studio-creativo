import './Contacto.css';

const instagram = 'na.hu_studiocreativo';

function Contacto() {
    return (
        <section className="contacto" id="contacto" aria-labelledby="titulo-contacto">
            <div className="contacto-contenido">
                <h2 id="titulo-contacto" className="contacto-titulo">Contacto</h2>
                <ul className="contacto-lista">
                    <li>
                        <a className="contacto-enlace" href={`https://www.instagram.com/${instagram}/`}>
                            <span className="contacto-icono-instagram" aria-hidden="true" />
                            {instagram}
                        </a>
                    </li>
                    <li>
                        <a className="contacto-enlace" href={`https://www.instagram.com/${instagram}/`}>
                            <span className="contacto-icono-instagram" aria-hidden="true" />
                            {instagram}
                        </a>
                    </li>
                    <li>
                        <a className="contacto-enlace" href={`https://www.instagram.com/${instagram}/`}>
                            <span className="contacto-icono-instagram" aria-hidden="true" />
                            {instagram}
                        </a>
                    </li>
                    <li>
                        <a className="contacto-enlace" href={`https://www.instagram.com/${instagram}/`}>
                            <span className="contacto-icono-instagram" aria-hidden="true" />
                            {instagram}
                        </a>
                    </li>
                </ul>
            </div>
            <img className="contacto-telefono" src="/telefono.png" width="1024" height="1536" alt="" />
        </section>
    )
}

export default Contacto;
