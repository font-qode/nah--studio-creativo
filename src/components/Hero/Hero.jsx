import './Hero.css';

function Hero() {
    return (
        <section className='hero' id="inicio">
            <div className="info-contenedor">
                <div className="logo-titulo-contenedor">
                    <img src="/logo_nahü_rojo.png" alt="Logo de NAHÜ" />
                    <div className='subtitulo-contenedor'>
                        <h5 className='subtitulo-hero'>Transformo ideas en estrategias</h5>
                        <h5 className='subtitulo-hero'>que funcionan</h5>
                    </div>
                    <div>
                        <a className='boton-hero' href="#contacto">Contame tu idea</a>
                    </div>
                </div>
                <div className="img-hero-contenedor">
                    <img className='img-hero' src="/M_logo.svg" alt="Imagen de Portada" />
                </div>
            </div>
            <div className="img-hero-mobile" aria-hidden="true">
                <div className="img-hero-mobile-lateral">
                    <img src="/M_logo.svg" alt="" />
                </div>
                <div className="img-hero-mobile-inferior">
                    <img src="/M_logo.svg" alt="" />
                </div>
            </div>
            <div className='explorar-contenedor'>
                <a className='explorar-span' href="#sobre-mi">Explorar <span className='flecha' aria-hidden="true">→</span></a>
            </div>
        </section>
    )
}

export default Hero;
