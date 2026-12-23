import { experiencia, educacion } from '../data/portfolio'
import './Recorrido.css'

// Componente chico que se usa dos veces: con experiencia y con educación.
function Lista({ titulo, items }) {
  return (
    <div>
      <h2>{titulo}</h2>
      <ul className="recorrido-lista">
        {items.map((item) => (
          <li key={item.id}>
            <h3>{item.titulo}</h3>
            <p className="recorrido-fecha">{item.fecha}</p>
            {item.texto && <p>{item.texto}</p>}
          </li>
        ))}
      </ul>
    </div>
  )
}

function Recorrido() {
  return (
    <section id="experiencia" className="recorrido">
      <div className="contenedor recorrido-columnas">
        <Lista titulo="Experiencia" items={experiencia} />
        <Lista titulo="Educación" items={educacion} />
      </div>
    </section>
  )
}

export default Recorrido
