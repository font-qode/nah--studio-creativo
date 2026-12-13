import "./Sobremi.css";

function Sobremi() {
  return (
    <section className="sobremi" id="sobre-mi">
      <div className="titulo-contenedor">
        <h2 className="titulo-regular">¡Hola, soy </h2>
        <h2 className="titulo-destacado"> MILI! </h2>
      </div>
      <div className="textos-contenedor">
        <p className="texto-seccion">
          Me encanta armar estrategias de contenido, lanzar campañas que
          realmente funcionen y crear piezas creativas que conecten con la
          audiencia
        </p>
        <p className="texto-seccion">
          Mi onda es comunicar de forma auténtica y efectiva: fortalecer la
          identidad de cada marca y hacer que se luzca en redes. Ofrezco un
          servicio integral que mezcla estrategia, creatividad y atención
          personalizada
        </p>
        <p className="texto-seccion">
          Soy una comunicadora comprometida, orientada a resultados y siempre
          con ganas de encontrar nuevas formas de potenciar la presencia
          digital de las marcas con las que trabajo
        </p>
      </div>
      <section className="info-educacion-contenedor" id="educacion" aria-labelledby="titulo-educacion">
        <span className="titulo-educacion" id="titulo-educacion">Educación</span>
        <ul className="texto-educacion">
          <li>Licenciatura en comunicacion / ORIENTACION EN PUBLICIDAD (UBA)</li>
          <li>CURSO DE COMMUNITY MANAGER (CAPACITARTE - UBA)</li>
          <li>Curso de Comercio Electrónico (PLATAFORMAS GOOGLE Y SANTANDER ACADEMY)</li>
          <li>Curso de Google Analytics (UTN CURSOS)</li>
        </ul>
      </section>

      <span className="titulo-educacion" id="titulo-educacion">Lo que me mueve</span>
      <div className="cartas-valores-contenedor">
        <div className="carta-contenedor">
          <img className="imagen-carta" src="/carta.png" alt="" />
          <div className="contenido-carta">
            <h4 className="titulo-valor">Creatividad</h4>
            <p className="texto-valor">
              Transformo ideas en conceptos visuales originales que comunican,
              inspiran y generan conexiones auténticas
            </p>
          </div>
        </div>
        <div className="carta-contenedor">
          <img className="imagen-carta" src="/carta.png" alt="" />
          <div className="contenido-carta">
            <h4 className="titulo-valor">Compromiso y calidad</h4>
            <p className="texto-valor">
              Me involucro en cada proyecto con responsabilidad, atención y
              dedicación, construyendo relaciones de confianza con mis clientes
            </p>
          </div>
        </div>
        <div className="carta-contenedor">
          <img className="imagen-carta" src="/carta.png" alt="" />
          <div className="contenido-carta">
            <h4 className="titulo-valor">Estrategia</h4>
            <p className="texto-valor">
              Cada decisión de diseño tiene un propósito. Construyendo marcas
              con dirección, coherencia y objetivos claros
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Sobremi;
