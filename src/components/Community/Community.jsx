import "./Community.css";

function Community() {
  return (
    <section className="community" id="community">
      <div className="trabajos-community-contenedor">
        <div className="info-community-contenedor">
          <h2 className="titulo-community">WORLDSKILLS ARGENTINA</h2>
          <p className="descripcion-1-community">
            Como Community Manager de WorldSkills Argentina, trabajo en la
            comunicación digital de una organización que impulsa el talento, las
            habilidades profesionales y la formación de nuevas generaciones.
          </p>
          <p className="descripcion-2-community">
            Desde la estrategia de contenidos hasta la creación de piezas
            visuales y la cobertura de actividades, mi trabajo busca transformar
            todo lo que sucede detrás de cada competencia en contenido que
            conecte, informe e inspire.
          </p>
          <button className="boton-community"> Mas información </button>
        </div>
      </div>
      <div className="trabajos-community-contenedor">
        <div className="info-community-contenedor">
          <h2 className="titulo-community">EL OBRADOR</h2>
          <p className="descripcion-1-community">
            Actualmente me desempeño como Community Manager de El Obrador, un
            centro creativo que reúne espacios de producción, con estudios de
            streaming, podcast y auditorio para desarrollar proyectos y generar
            contenido.
          </p>
          <p className="descripcion-2-community">
            Desde mi rol, trabajo en la comunicación integral del espacio,
            combinando estrategia, creatividad y producción para mostrar todo lo
            que sucede dentro de El Obrador y conectar con la audiencia.
          </p>
          <button className="boton-community"> Mas información </button>
        </div>
      </div>
      <div className="trabajos-community-contenedor bloque-escuela-vecinos">
        <div className="fondo-escuela-vecinos" aria-hidden="true">
          <img src="/ev.jpeg" alt="" />
        </div>
        <div className="info-community-contenedor">
          <h2 className="titulo-community">ESCUELA DE VECINOS</h2>
          <p className="descripcion-1-community">
            Escuela de Vecinos es un programa educativo de Fundación Éforo que
            promueve la participación social, cívica y política de jóvenes
            estudiantes, invitándolos a involucrarse en las problemáticas de su
            comunidad y desarrollar propuestas para generar cambios.
          </p>
          <p className="descripcion-2-community">
            A través de las coberturas de sus actividades y encuentros, mi
            trabajo consiste en registrar, comunicar y dar visibilidad a cada
            experiencia, poniendo en primer plano a sus protagonistas y las
            ideas que construyen.
          </p>
          <button className="boton-community"> Mas información </button>
        </div>
      </div>
    </section>
  );
}

export default Community;
