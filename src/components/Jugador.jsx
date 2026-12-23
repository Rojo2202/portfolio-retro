import Sprite from './Sprite'
import { personaje, pasoAbierto, pasoCerrado, polvo } from '../data/sprites'

const MS_ENTRE_HUELLAS = 120

// El personaje y el polvo que levanta.
// viaje: de dónde a dónde va (en %), cuánto dura y hacia qué lado mira.
function Jugador({ viaje, golpes, efectos }) {
  const { desde, hasta, duracion, mirada } = viaje

  // Nubecitas de polvo repartidas por el camino, cada una con su demora
  const cantidad = Math.floor(duracion / MS_ENTRE_HUELLAS)
  const huellas = Array.from({ length: cantidad }, (_, i) => ({
    left: `${desde + ((hasta - desde) * i) / cantidad}%`,
    animationDelay: `${i * MS_ENTRE_HUELLAS}ms`,
  }))

  return (
    <>
      {huellas.map((estilo, i) => (
        <span key={`${golpes}-${i}`} className="polvo" style={estilo}>
          <Sprite sprite={polvo} escala={4} />
        </span>
      ))}

      {/* Polvo al caer del salto, uno para cada lado */}
      {efectos && golpes > 0 && (
        <div key={`caida-${golpes}`} className="caida" style={{ left: `${hasta}%` }}>
          <span><Sprite sprite={polvo} escala={4} /></span>
          <span><Sprite sprite={polvo} escala={4} /></span>
        </div>
      )}

      <div className="jugador" style={{ left: `${hasta}%` }}>
        <div key={golpes} className={golpes > 0 ? 'saltando' : ''}>
          <div
            className={`cuadros ${duracion > 0 ? 'caminando' : ''}`}
            style={{ transform: `scaleX(${mirada})` }}
          >
            <span className="cuadro-quieto"><Sprite sprite={personaje} escala={4} /></span>
            <span className="cuadro-abierto"><Sprite sprite={pasoAbierto} escala={4} /></span>
            <span className="cuadro-cerrado"><Sprite sprite={pasoCerrado} escala={4} /></span>
          </div>
        </div>
      </div>
    </>
  )
}

export default Jugador
