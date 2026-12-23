// Iconos de Habilidades. La clave es el id de cada habilidad en portfolio.js.
// Igual que en sprites.js: cada letra es un píxel y el punto es transparente.

const paleta = {
  A: '#fbb62e', // dorado
  B: '#fffdf5', // blanco
  C: '#8fd0ff', // celeste
  G: '#6fd45f', // verde
  R: '#ff7a5c', // coral
  K: '#1b1430', // tinta
}

const dibujos = {
  // Un ticket
  soporte: [
    'AAAAAAAAAA',
    'AKKKKAAKAA',
    'AAAAAAAAA.',
    '.AKKKAAKA.',
    '.AAAAAAAA.',
    'AKKKKAAKAA',
    'AAAAAAAAAA',
  ],
  // Una terminal
  so: [
    'BBBBBBBBBB',
    'BKKKKKKKKB',
    'BKGKKKKKKB',
    'BKKGKKKKKB',
    'BKGKGGGKKB',
    'BKKKKKKKKB',
    'BBBBBBBBBB',
    '...BBBB...',
  ],
  // Equipos conectados
  redes: [
    '...CCCC...',
    '...CCCC...',
    '....BB....',
    '.BBBBBBBB.',
    '.B..BB..B.',
    'CCC.CC.CCC',
    'CCC.CC.CCC',
  ],
  // Contenedores apilados
  docker: [
    '....CCC....',
    '....CKC....',
    '....CCC....',
    '...........',
    'CCC.CCC.CCC',
    'CKC.CKC.CKC',
    'CCC.CCC.CCC',
  ],
  // Una página web
  react: [
    'BBBBBBBBBB',
    'BRBABGBBBB',
    'BBBBBBBBBB',
    'BKKKKKKKKB',
    'BKCCKAAAKB',
    'BKCCKAAAKB',
    'BKKKKKKKKB',
    'BBBBBBBBBB',
  ],
  // Llaves de código
  js: [
    '..AA..AA..',
    '.AA....AA.',
    '.AA....AA.',
    'AA......AA',
    '.AA....AA.',
    '.AA....AA.',
    '..AA..AA..',
  ],
  // Un chip
  c: [
    '.B.B..B.B.',
    'GGGGGGGGGG',
    'GGKKKKKKGG',
    'GGKKKKKKGG',
    'GGKKKKKKGG',
    'GGGGGGGGGG',
    '.B.B..B.B.',
  ],
  // Una rama
  git: [
    'RR.....RR.',
    'RR.....RR.',
    'BB.....BB.',
    'BB....BB..',
    'BBBBBBB...',
    'BB........',
    'RR........',
    'RR........',
  ],
}

export const iconos = Object.fromEntries(
  Object.entries(dibujos).map(([id, pixeles]) => [id, { paleta, pixeles }]),
)
