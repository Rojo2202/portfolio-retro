import Sprite from './Sprite'
import { moneda } from '../data/sprites'

// Un bloque "?" de la portada.
// golpe: número del golpe actual, o null si no es el bloque golpeado.
function Bloque({ titulo, left, golpe, usado, onGolpear }) {
  const golpeado = golpe !== null

  return (
    <button className="bloque" style={{ left }} onClick={onGolpear}>
      <span className="bloque-titulo">{titulo}</span>
      {/* Al cambiar la key, React recrea el elemento y la animación arranca de nuevo */}
      <span
        key={golpe}
        className={`bloque-caja ${golpeado ? 'golpeado' : ''} ${usado ? 'usado' : ''}`}
        aria-hidden="true"
      >
        {golpeado && (
          <span className="bloque-moneda"><Sprite sprite={moneda} escala={4} /></span>
        )}
        <span className="bloque-cara">{usado ? '!' : '?'}</span>
      </span>
    </button>
  )
}

export default Bloque
