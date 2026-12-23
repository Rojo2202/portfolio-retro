// ============================================================
//  TODO el contenido del portfolio vive acá.
//  No hace falta tocar los componentes para cambiar textos.
// ============================================================

export const perfil = {
  nombre: 'Agustín Calderón',
  rol: 'Estudiante de Ingeniería en Sistemas',
  // Lo primero que se lee, antes de tocar ningún bloque
  saludo: '¡Hola! Busco mi primer trabajo en IT, como desarrollador o en soporte. Tocá los bloques para conocerme.',
}

// Los bloques "?" de la portada. Podés agregar o sacar.
export const bloques = [
  {
    id: 'quien',
    titulo: 'Quién soy',
    texto: 'Estudio Ingeniería en Sistemas de Información en la UTN, en 3er año. Vivo en Buenos Aires.',
  },
  {
    id: 'que',
    titulo: 'Qué hago',
    texto: 'Trabajo con Linux, Windows, redes y Docker. Programo en C, C++ y JavaScript, y armo interfaces con React.',
  },
  {
    id: 'busco',
    titulo: 'Qué busco',
    texto: 'Mi primer trabajo en IT, como desarrollador o en soporte. Tengo horario adaptable y me sirve presencial o remoto.',
  },
]

// El dibujo de cada una está en iconos.js, con el mismo id.
export const habilidades = [
  { id: 'soporte', nombre: 'Mesa de ayuda', detalle: 'Gestión de tickets e inventario de equipos con GLPI. También reparo y mantengo computadoras de conocidos y familiares desde 2020.' },
  { id: 'so', nombre: 'Linux y Windows', detalle: 'Uso los dos sistemas y armo máquinas virtuales con VirtualBox.' },
  { id: 'redes', nombre: 'Redes', detalle: 'TCP/IP, direccionamiento IP y comunicación por sockets.' },
  { id: 'docker', nombre: 'Docker', detalle: 'Levanté GLPI y su base MariaDB con Docker Compose, en un entorno local.' },
  { id: 'react', nombre: 'Front end', detalle: 'React, Bootstrap, SASS, HTML y CSS. Hice el curso de React en Coderhouse, y este portfolio está hecho con React.' },
  { id: 'js', nombre: 'JavaScript', detalle: 'Hice una app del clima que consulta una API externa, una lista de tareas con clases y un juego de adivinar colores.' },
  { id: 'c', nombre: 'C y C++', detalle: 'En la UTN trabajé en un simulador de sistema operativo en C, con hilos, sockets y manejo de memoria.' },
  { id: 'git', nombre: 'Git y GitHub', detalle: 'Control de versiones en los trabajos de la facultad y en mis proyectos personales.' },
]

// Si "demo" o "codigo" quedan vacíos, ese botón no aparece.
export const proyectos = [
  {
    id: 'glpi',
    nombre: 'Mesa de ayuda IT con GLPI',
    descripcion: 'Mesa de ayuda funcional en un entorno local: seis tickets de ejemplo resueltos y documentados, base de conocimiento y un script de diagnóstico en Bash para adjuntar a los tickets.',
    tecnologias: ['GLPI', 'Docker Compose', 'MariaDB', 'Bash'],
    demo: '',
    codigo: 'https://github.com/Rojo2202/mesa-de-ayuda-glpi',
  },
  {
    id: 'so',
    nombre: 'Simulador de sistema operativo',
    descripcion: 'Trabajo práctico de Sistemas Operativos (UTN). Kernel, CPU, memoria, swap y entrada/salida son programas separados que se comunican por sockets. Tiene planificación FIFO y Round Robin, segmentación de memoria y mutex.',
    tecnologias: ['C', 'Linux', 'Sockets', 'Hilos'],
    demo: '',
    codigo: 'https://github.com/Rojo2202/operating-systems-project',
  },
  {
    id: 'portfolio',
    nombre: 'Este portfolio',
    descripcion: 'Un personaje camina, salta y golpea bloques para contar quién soy. Los dibujos se generan con código, sin imágenes ni librerías de animación.',
    tecnologias: ['React', 'JavaScript', 'CSS', 'Vite'],
    demo: '',
    codigo: 'https://github.com/Rojo2202/portfolio-retro',
  },
  {
    id: 'clima',
    nombre: 'Weather Channel',
    descripcion: 'Escribís una ciudad y muestra la temperatura y el estado del tiempo actual, con datos de la API de OpenWeather.',
    tecnologias: ['JavaScript', 'jQuery', 'API'],
    demo: 'https://rojo2202.github.io/WeatherChannel/',
    codigo: 'https://github.com/Rojo2202/WeatherChannel',
  },
  {
    id: 'tareas',
    nombre: 'Lista de tareas',
    descripcion: 'Permite agregar, editar y borrar tareas. Cada tarea es un objeto de una clase que arma sus propios elementos en la página.',
    tecnologias: ['JavaScript', 'Clases', 'Bootstrap'],
    demo: '',
    codigo: 'https://github.com/Rojo2202/ToDoList',
  },
  {
    id: 'color',
    nombre: 'Color Game',
    descripcion: 'Te da un código RGB y tenés que adivinar qué cuadrado tiene ese color. Tiene modo fácil y difícil.',
    tecnologias: ['JavaScript', 'Bootstrap'],
    demo: 'https://rojo2202.github.io/Color-Game/',
    codigo: 'https://github.com/Rojo2202/Color-Game',
  },
  {
    id: 'tetris',
    nombre: 'Tetris',
    descripcion: 'El clásico juego de bloques, con puntaje y piezas que rotan. Lo hicimos en un equipo de cinco para la UTN, con programación orientada a objetos.',
    tecnologias: ['Wollok'],
    demo: '',
    codigo: 'https://github.com/pdepjm/2023-o-tpi-game-los-inimputables',
  },
]

export const experiencia = [
  {
    id: 'soporte',
    titulo: 'Soporte técnico informal',
    fecha: '2020 – Actualidad',
    texto: 'Reparación y mantenimiento de computadoras de conocidos y familiares. Asistencia a personas mayores en el uso de la computadora.',
  },
  {
    id: 'reparto',
    titulo: 'Repartidor en apps de mensajería',
    fecha: 'Ene 2022 – Actualidad',
    texto: 'Atención directa al cliente, resolución de imprevistos y gestión autónoma de varios pedidos a la vez.',
  },
]

export const educacion = [
  {
    id: 'utn',
    titulo: 'Ingeniería en Sistemas de Información, UTN',
    fecha: '2020 – Actualidad',
    texto: '3er año, 15 materias aprobadas, entre ellas Sistemas Operativos, Ciberseguridad y Paradigmas de Programación.',
  },
  {
    id: 'coder',
    titulo: 'Desarrollador Web Front End (React), Coderhouse',
    fecha: 'Dic 2022 – Feb 2023',
  },
  {
    id: 'ingles',
    titulo: 'Inglés B1, estudio particular',
    fecha: '2023 – Actualidad',
    texto: 'Con foco en lectura técnica y comunicación oral.',
  },
  {
    id: 'secundario',
    titulo: 'Bachillerato en informática, Instituto San Ramón Nonato',
    fecha: '2015 – 2019',
  },
]

// Los que tienen la url vacía no se muestran.
// Para el CV: poné el PDF en la carpeta public/ y acá 'cv.pdf'.
export const contacto = [
  { id: 'github', nombre: 'GitHub', url: 'https://github.com/Rojo2202' },
  { id: 'linkedin', nombre: 'LinkedIn', url: 'https://www.linkedin.com/in/agustin-calderon-dev/' },
  { id: 'mail', nombre: 'Mail', url: 'mailto:agustincalderon780@gmail.com' },
  { id: 'cv', nombre: 'Bajar CV', url: '' },
]
