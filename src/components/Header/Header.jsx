import { useRef, useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import './Header.css';

const secciones = [
    ['inicio', 'Inicio'],
    ['sobre-mi', 'Sobre mí'],
    ['trabajos', 'Trabajos'],
    ['campanas', 'Campañas'],
    ['community', 'Community'],
    ['contacto', 'Contacto'],
];

function Header() {
    const [menuAbierto, setMenuAbierto] = useState(false);
    const botonMenu = useRef(null);

    function cerrarConEscape(evento) {
        if (evento.key === 'Escape' && menuAbierto) {
            setMenuAbierto(false);
            botonMenu.current.focus();
        }
    }

    return (
        <header className="header-contenedor" onKeyDown={cerrarConEscape}>
            <div className="logo-contenedor">
                <a href="#inicio">
                    <img className="img-logo" src="/logo_N_rojo.png" alt="logo de NAHÜ" />
                </a>
            </div>
            <button
                ref={botonMenu}
                type="button"
                className="header-boton-menu"
                aria-controls="navegacion-principal"
                aria-expanded={menuAbierto}
                aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
                onClick={() => setMenuAbierto(!menuAbierto)}
            >
                {menuAbierto ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
            </button>
            <nav
                id="navegacion-principal"
                className="secciones-contenedor"
                aria-label="Navegación principal"
                data-abierto={menuAbierto}
            >
                {secciones.map(([id, titulo]) => (
                    <a
                        key={id}
                        className="enlaces-secciones"
                        href={`#${id}`}
                        onClick={() => setMenuAbierto(false)}
                    >
                        {titulo}
                    </a>
                ))}
            </nav>
        </header>
    )
}

export default Header;
