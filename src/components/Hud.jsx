import { perfil } from '../data/portfolio'
import './Hud.css'

// La barra fija de arriba: tu nombre (vuelve al inicio) y el menú.
function Hud() {
  return (
    <header className="hud">
      <a className="hud-nombre" href="#inicio">{perfil.nombre}</a>
      <nav aria-label="Secciones">
        <a href="#habilidades">Habilidades</a>
        <a href="#proyectos">Proyectos</a>
        <a href="#experiencia">Experiencia</a>
        <a href="#contacto">Contacto</a>
      </nav>
    </header>
  )
}

export default Hud
