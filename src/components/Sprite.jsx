// Convierte un dibujo de letras (ver data/sprites.js) en un SVG.
// Props: sprite = el dibujo, escala = cuántos px mide cada "píxel".
function Sprite({ sprite, escala = 4 }) {
  const { pixeles, paleta } = sprite
  const ancho = pixeles[0].length
  const alto = pixeles.length

  return (
    <svg
      width={ancho * escala}
      height={alto * escala}
      viewBox={`0 0 ${ancho} ${alto}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* La expresión regular junta letras iguales seguidas ("HHH") y saltea los
          puntos: así sale un rectángulo por tramo y no uno por píxel */}
      {pixeles.map((fila, y) =>
        [...fila.matchAll(/([^.])\1*/g)].map(({ 0: tramo, 1: letra, index: x }) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={tramo.length} height="1" fill={paleta[letra]} />
        )),
      )}
    </svg>
  )
}

export default Sprite
