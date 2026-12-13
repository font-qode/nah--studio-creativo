import { useRef, useState } from "react";
import "./Header.css";

const secciones = [
  ["inicio", "Inicio"],
  ["sobre-mi", "Sobre mí"],
  ["trabajos", "Trabajos"],
  ["campanas", "Campañas"],
  ["community", "Community"],
  ["contacto", "Contacto"],
];

function Header() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const botonMenu = useRef(null);
  

  function cerrarConEscape(evento) {
    if (evento.key === "Escape" && menuAbierto) {
      setMenuAbierto(false);
      botonMenu.current?.focus();
    }
  }

  return (
    <header
    initial={{ opacity: 0, y: -30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1.2 }} viewport={{ once: true }}
      className="header-contenedor"
      data-oculto={menuAbierto}
      onKeyDown={cerrarConEscape}
    >
      <a className="logo-contenedor" href="#inicio">
        <img
          className="img-logo"
          src="/logo_N_rojo.png"
          alt="NAHÜ — Inicio"
        />
      </a>

      {/* Navegación de computadora */}
      <nav
        className="secciones-contenedor"
        aria-label="Navegación principal"
      >
        {secciones.map(([id, titulo]) => (
          <a
            key={id}
            className="enlaces-secciones"
            href={`#${id}`}
          >
            {titulo}
          </a>
        ))}
      </nav>

      <button
        ref={botonMenu}
        type="button"
        className="header-boton-menu"
        aria-controls="navegacion-mobile"
        aria-expanded={menuAbierto}
        aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
        onClick={() => setMenuAbierto((abierto) => !abierto)}
      >
        <span className="header-menu-linea" aria-hidden="true" />
        <span className="header-menu-linea" aria-hidden="true" />
        <span className="header-menu-linea" aria-hidden="true" />
      </button>

      {/* Navegación de celular */}
      <nav
        id="navegacion-mobile"
        className="header-menu-mobile"
        aria-label="Navegación principal móvil"
        data-abierto={menuAbierto}
        inert={!menuAbierto}
      >
        {secciones.map(([id, titulo], indice) => (
          <a
            key={id}
            className="enlaces-secciones"
            href={`#${id}`}
            style={{ "--orden-enlace": indice }}
            onClick={() => setMenuAbierto(false)}
          >
            {titulo}
          </a>
        ))}
      </nav>
    </header>
  );
}

export default Header;
