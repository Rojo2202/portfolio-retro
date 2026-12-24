# Portfolio de Agustín Calderón

Soy estudiante de Ingeniería en Sistemas (UTN) y busco mi primer trabajo en IT, con foco en soporte y help desk. Este es mi portfolio, con estética de videojuego de 8 bits: un personaje camina, salta y golpea bloques para contar quién soy.

**Sitio:** https://rojo2202.github.io/portfolio-retro/

![Portada del portfolio](public/vista-previa.png)

## Tecnologías

React, JavaScript, CSS y Vite. Sin librerías de componentes ni de animación.

## Detalles técnicos

- **Dibujos generados con código:** cada sprite es una lista de textos donde cada letra es un píxel. El componente `Sprite` los convierte en SVG.
- **Animaciones con CSS:** React solo calcula el recorrido y la duración. La caminata, el salto y la moneda son animaciones de CSS encadenadas.
- **Accesibilidad:** se puede usar con teclado, y un botón permite apagar los efectos de la portada.
- **Contenido separado del código:** todos los textos y links están en `src/data/portfolio.js`.

## Cómo correrlo

Requiere Node 20.19 o superior (en la versión 22, desde la 22.12).

```bash
npm install
npm run dev
```

## Estructura

```
src/
  data/         textos, sprites e iconos
  components/   un componente por archivo, con su CSS al lado
  App.jsx       orden de las secciones
  index.css     colores, fuentes y estilos generales
```

## Autor

© 2026 Agustín Calderón. Todos los derechos reservados.

[LinkedIn](https://www.linkedin.com/in/agustin-calderon-dev/) · [GitHub](https://github.com/Rojo2202)
