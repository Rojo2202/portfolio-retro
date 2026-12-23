import Proyecto from './Proyecto'
import { proyectos } from '../data/portfolio'
import './Proyectos.css'

// Recorre la lista y crea un <Proyecto /> por cada elemento.
function Proyectos() {
  return (
    <section id="proyectos" className="proyectos">
      <div className="contenedor">
        <h2>Proyectos</h2>
        <div className="proyectos-lista">
          {proyectos.map((proyecto, indice) => (
            <Proyecto key={proyecto.id} nivel={`1-${indice + 1}`} {...proyecto} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Proyectos
