// Una tarjeta de proyecto. Todo le llega por props.
function Proyecto({ nivel, nombre, descripcion, tecnologias, demo, codigo }) {
  // Solo quedan los botones que tienen link
  const links = [
    { texto: 'Ver demo', url: demo },
    { texto: 'Ver código', url: codigo },
  ].filter((link) => link.url)

  return (
    <article className="proyecto">
      <p className="proyecto-nivel">Nivel {nivel}</p>
      <h3>{nombre}</h3>
      <p>{descripcion}</p>
      <ul className="proyecto-tecnologias" aria-label="Tecnologías">
        {tecnologias.map((tecnologia) => (
          <li key={tecnologia}>{tecnologia}</li>
        ))}
      </ul>
      {links.length > 0 && (
        <div className="proyecto-links">
          {links.map(({ texto, url }) => (
            <a
              key={texto}
              className="boton"
              href={url}
              target="_blank"
              rel="noreferrer"
              aria-label={`${texto} de ${nombre}`}
            >
              {texto}
            </a>
          ))}
        </div>
      )}
    </article>
  )
}

export default Proyecto
