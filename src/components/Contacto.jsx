import { contacto } from '../data/portfolio'
import './Contacto.css'

// Cada link es un caño. Los que no tienen url no se muestran.
function Contacto() {
  return (
    <section id="contacto" className="contacto">
      <div className="contenedor">
        <h2>Contacto</h2>
        <p>¿Jugamos en el mismo equipo? Escribime.</p>
      </div>
      <div className="canos">
        {contacto.filter(({ url }) => url).map(({ id, nombre, url }) => (
          <a
            key={id}
            className="cano"
            href={url}
            // El mail abre el programa de correo: no necesita pestaña nueva
            target={url.startsWith('mailto:') ? undefined : '_blank'}
            rel="noreferrer"
          >
            <span>{nombre}</span>
          </a>
        ))}
      </div>
      <div className="piso" />
    </section>
  )
}

export default Contacto
