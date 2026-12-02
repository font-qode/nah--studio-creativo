import './Educacion.css';

function Educacion() {
    return (
        <section className='educacion' id="educacion">
            <div className='info-educacion-contenedor'>
                <img className='imagen-hoja' src="/hoja.png" width="1025" height="1534" alt="Estrategia · Diseño · Resultados" />
                <div className='texto-educacion'>
                    <p>Licenciatura en comunicacion / ORIENTACION EN PUBLICIDAD (UBA)</p>
                    <p>CURSO DE COMMUNITY MANAGER (CAPACITARTE - UBA)</p>
                    <p>Curso de Comercio Electrónico (PLATAFORMAS GOOGLE Y SANTANDER ACADEMY)</p>
                    <p>Curso de Google Analytics (UTN CURSOS)</p>
                </div>
            </div>
            <div className='titulo-educacion-contenedor'>
                <h2 className='titulo-educacion'>Educación</h2>
            </div>
        </section>
    )
}

export default Educacion;
