import './Header.css';

function Header() {
    return (
        <section className='header-contenedor'>
            <div className="logo-contenedor">
                <img className='img-logo' src="logo_N_rojo.png" alt="logo de NAHÜ" />
            </div>
            <div className="secciones-contenedor">
                <div className="secciones">
                    <a className='enlaces-secciones' href="#inicio">Inicio</a>
                </div>
                <div className="secciones">
                    <a className='enlaces-secciones' href="#sobre-mi">Sobre mi</a>
                </div>
                <div className="secciones">
                    <a className='enlaces-secciones' href="#trabajos">Trabajos</a>
                </div>
                <div className="secciones">
                    <a className='enlaces-secciones' href="#campanas">Campañas</a>
                </div>
                <div className="secciones">
                    <a className='enlaces-secciones' href="#community">Community</a>
                </div>
                <div className="secciones">
                    <a className='enlaces-secciones' href="#educacion">Educación</a>
                </div>
                <div className="secciones">
                    <a className='enlaces-secciones' href="#contacto">Contacto</a>
                </div>
            </div>
        </section>
    )
}

export default Header;