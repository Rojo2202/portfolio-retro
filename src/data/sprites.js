// Cada letra es un píxel. El punto es transparente.
// Los colores de cada letra se definen en la paleta.

const paletaPersonaje = {
  H: '#2e1a10', // pelo
  S: '#f7b98b', // piel
  K: '#1b1430', // ojos
  D: '#a8683c', // barba
  R: '#8f3a2c', // boca
  L: '#6cc4f5', // celeste
  W: '#ffffff', // blanco
  P: '#2b3f8f', // pantalón
  Z: '#2e1a10', // zapatillas
}

// La parte de arriba es igual en todos los cuadros: solo cambian las piernas.
const torso = [
  '...HHHHHH...',
  '..HHHHHHHH..',
  '..HHHSSSSH..',
  '..HSSKSSKS..',
  '..HSSKSSKS..',
  '..DSSDDDDS..',
  '..DDDDRRDD..',
  '...DDDDDD...',
  '..LWLWWLWL..',
  '.LLWLWWLWLL.',
  '.SSWLWWLWSS.',
  '.SSWLWWLWSS.',
  '..LWLWWLWL..',
]

export const personaje = {
  paleta: paletaPersonaje,
  pixeles: [
    ...torso,
    '..PPPPPPPP..',
    '..PPP..PPP..',
    '..PPP..PPP..',
    '.ZZZZ..ZZZZ.',
  ],
}

// Los dos cuadros de la caminata: piernas abiertas y piernas juntas
export const pasoAbierto = {
  paleta: paletaPersonaje,
  pixeles: [
    ...torso,
    '..PPPPPPPP..',
    '.PPPP..PPPP.',
    'ZPPP....PPPZ',
    'ZZ.......ZZZ',
  ],
}

export const pasoCerrado = {
  paleta: paletaPersonaje,
  pixeles: [
    ...torso,
    '..PPPPPPPP..',
    '...PPPPPP...',
    '...PPPPPP...',
    '...ZZZZZZZ..',
  ],
}

export const polvo = {
  paleta: { A: '#fffdf5', B: '#f2c9a0' },
  pixeles: ['.AA.', 'AAAA', 'BAAB', '.BB.'],
}

const formaNube = [
  '......AAAA......',
  '....AAAAAAAA....',
  '..AAAAAAAAAAAA..',
  '.AAAAAAAAAAAAAA.',
  'AAAAAAAAAAAAAAAA',
  '.BBBAABBBBAABBB.',
]

// Truco de los juegos viejos: la nube y el arbusto son el mismo
// dibujo con otros colores. Así ahorraban memoria.
export const nube = { paleta: { A: '#ffffff', B: '#cfe3ff' }, pixeles: formaNube }
export const arbusto = { paleta: { A: '#4cb944', B: '#2c7a2c' }, pixeles: formaNube }

// Un cerro lejano: cada fila es 2 píxeles más ancha que la de arriba
const ALTO_CERRO = 12
export const cerro = {
  paleta: { A: '#4a80e6' },
  pixeles: Array.from({ length: ALTO_CERRO }, (_, y) => {
    const borde = '.'.repeat(ALTO_CERRO - 1 - y)
    return borde + 'A'.repeat(4 + y * 2) + borde
  }),
}

export const moneda = {
  paleta: { K: '#1b1430', A: '#fbb62e', W: '#fff3c4' },
  pixeles: [
    '..KKKK..',
    '.KAAAAK.',
    'KAWAAAAK',
    'KAWAAAAK',
    'KAWAAAAK',
    'KAWAAAAK',
    '.KAAAAK.',
    '..KKKK..',
  ],
}
