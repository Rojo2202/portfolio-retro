import { perfil } from '../data/portfolio'
import './Pie.css'

const anio = new Date().getFullYear()

function Pie() {
  return (
    <footer className="pie">
      <p><span className="pie-simbolo">©</span> {anio} {perfil.nombre}. Todos los derechos reservados.</p>
      <p>Diseñado y desarrollado con React.</p>
    </footer>
  )
}

export default Pie
