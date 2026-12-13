import { motion } from "framer-motion";
import { animacionImagen } from "../animacionImagen";
import './Footer.css';

function Footer() {
    return (
        <footer className="footer">
            <motion.img {...animacionImagen} className="footer-logo" src="/logo_nahü_blanco.png" width="500" height="500" alt="NAHÜ Studio Creativo" />
            <span className="footer-copy">© 2026 NAHÜ Studio Creativo</span>
        </footer>
    )
}

export default Footer;
