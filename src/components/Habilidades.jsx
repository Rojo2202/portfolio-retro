import { useState } from 'react'
import Sprite from './Sprite'
import { habilidades } from '../data/portfolio'
import { iconos } from '../data/iconos'
import './Habilidades.css'

// Un inventario: elegís un casillero y al lado se ve el detalle.
function Habilidades() {
  const [elegida, setElegida] = useState(habilidades[0])

  return (
    <section id="habilidades" className="habilidades">
      <div className="contenedor">
        <h2>Habilidades</h2>
        <div className="inventario">
          <div className="casilleros">
            {habilidades.map((habilidad) => (
              <button
                key={habilidad.id}
                className="casillero"
                aria-pressed={habilidad.id === elegida.id}
                onClick={() => setElegida(habilidad)}
              >
                <Sprite sprite={iconos[habilidad.id]} escala={4} />
                {habilidad.nombre}
              </button>
            ))}
          </div>
          <div className="detalle" aria-live="polite">
            <h3>{elegida.nombre}</h3>
            <p>{elegida.detalle}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Habilidades
