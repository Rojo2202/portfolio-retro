import Hud from './components/Hud'
import Hero from './components/Hero'
import Habilidades from './components/Habilidades'
import Proyectos from './components/Proyectos'
import Recorrido from './components/Recorrido'
import Contacto from './components/Contacto'
import Pie from './components/Pie'

function App() {
  return (
    <>
      <a className="saltar-al-contenido" href="#contenido">Saltar al contenido</a>
      <Hud />
      <main id="contenido">
        <Hero />
        <Habilidades />
        <Proyectos />
        <Recorrido />
        <Contacto />
      </main>
      <Pie />
    </>
  )
}

export default App
