import { useState } from 'react'
import Sprite from './Sprite'
import Bloque from './Bloque'
import Jugador from './Jugador'
import { perfil, bloques } from '../data/portfolio'
import { nube, arbusto, cerro, moneda } from '../data/sprites'
import './Hero.css'

const MS_POR_TRAMO = 700 // cuánto tarda en ir de un bloque al siguiente
const MS_POR_PASO = 240

// Reparte los bloques en partes iguales a lo ancho de la escena
const posicion = (indice) => ((indice + 0.5) / bloques.length) * 100

// Si la persona ya eligió con el botón, se respeta. Si no, se usa lo que
// diga su sistema (Windows y los celulares permiten pedir menos movimiento).
function efectosIniciales() {
  const guardado = localStorage.getItem('efectos')
  if (guardado) return guardado === 'si'
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// La portada jugable
function Hero() {
  const [activo, setActivo] = useState(null) // índice del último bloque golpeado
  const [abiertos, setAbiertos] = useState([]) // ids de los bloques ya abiertos
  const [golpes, setGolpes] = useState(0) // cuenta los golpes y reinicia las animaciones
  const [viaje, setViaje] = useState({ desde: 6, hasta: 6, duracion: 0, mirada: 1 })
  const [efectos, setEfectos] = useState(efectosIniciales)

  const completo = abiertos.length === bloques.length

  function cambiarEfectos() {
    localStorage.setItem('efectos', efectos ? 'no' : 'si')
    setEfectos(!efectos)
  }

  function golpear(indice) {
    const { id } = bloques[indice]
    const desde = viaje.hasta
    const hasta = posicion(indice)
    const tramos = (Math.abs(hasta - desde) / 100) * bloques.length

    setViaje({
      desde,
      hasta,
      duracion: efectos ? Math.round(tramos * MS_POR_TRAMO) : 0,
      mirada: hasta === desde ? viaje.mirada : Math.sign(hasta - desde),
    })
    setActivo(indice)
    setGolpes(golpes + 1)
    if (!abiertos.includes(id)) setAbiertos([...abiertos, id])
  }

  return (
    <section id="inicio" className={`hero ${efectos ? '' : 'sin-efectos'}`}>
      <div className="hero-nube hero-nube-1"><Sprite sprite={nube} escala={6} /></div>
      <div className="hero-nube hero-nube-2"><Sprite sprite={nube} escala={4} /></div>
      <div className="hero-cerro hero-cerro-1"><Sprite sprite={cerro} escala={10} /></div>
      <div className="hero-cerro hero-cerro-2"><Sprite sprite={cerro} escala={6} /></div>

      <div className="hero-marcador">
        <p>
          <Sprite sprite={moneda} escala={2} />
          <span>{abiertos.length}/{bloques.length}</span>
          {completo && <span className="hero-completo">¡Completo!</span>}
        </p>
        <button onClick={cambiarEfectos}>Efectos: {efectos ? 'sí' : 'no'}</button>
      </div>

      <div className="hero-texto">
        <h1>{perfil.nombre}</h1>
        <p className="hero-rol">{perfil.rol}</p>
        <div className="hero-dialogo" aria-live="polite">
          {activo === null ? (
            <p>{perfil.saludo}</p>
          ) : (
            <p><strong>{bloques[activo].titulo}:</strong> {bloques[activo].texto}</p>
          )}
        </div>
      </div>

      {/* Variables de CSS: --viaje es cuánto camina y --pasos, cuántos pasos da */}
      <div
        className="escena"
        style={{ '--viaje': `${viaje.duracion}ms`, '--pasos': viaje.duracion / MS_POR_PASO }}
      >
        <div className="escena-arbusto"><Sprite sprite={arbusto} escala={5} /></div>
        {bloques.map((bloque, indice) => (
          <Bloque
            key={bloque.id}
            titulo={bloque.titulo}
            left={`${posicion(indice)}%`}
            golpe={indice === activo ? golpes : null}
            usado={abiertos.includes(bloque.id)}
            onGolpear={() => golpear(indice)}
          />
        ))}
        <Jugador viaje={viaje} golpes={golpes} efectos={efectos} />
      </div>
      <div className="piso" />
    </section>
  )
}

export default Hero
