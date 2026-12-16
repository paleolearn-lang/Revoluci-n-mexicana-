// Normalización y calificación de transcripciones.
import type { OpDiff, Reglas, Resultado } from '../types'

const PUNTUACION = /[.,;:¡!¿?"'“”‘’()«»\-–—/·]/g

/**
 * Normaliza un texto antes de comparar:
 * minúsculas, sin corchetes ni marcas de cursiva, s larga → s, sin acentos
 * (pero conserva ñ y ç), puntuación opcional, espacios simples,
 * y u/v e i/j según las reglas de la lección.
 */
export function normalizar(texto: string, reglas: Reglas = {}): string {
  let t = texto.normalize('NFC').toLowerCase()
  t = t.replace(/[[\]*_^]/g, '').replace(/ſ/g, 's')
  // Proteger ñ y ç antes de quitar diacríticos.
  t = t.replace(/ñ/g, '\u0001').replace(/ç/g, '\u0002')
  t = t.normalize('NFD').replace(/[̀-ͯ]/g, '')
  t = t.replace(/\u0001/g, 'ñ').replace(/\u0002/g, 'ç')
  t = t.replace(PUNTUACION, ' ')
  if (reglas.uv) t = t.replace(/v/g, 'u')
  if (reglas.ij) t = t.replace(/j/g, 'i')
  return t.replace(/\s+/g, ' ').trim()
}

/** Distancia de Levenshtein con la tabla completa (para reconstruir la diferencia). */
function tabla(a: string, b: string): number[][] {
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)),
  )
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const costo = a[i - 1] === b[j - 1] ? 0 : 1
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + costo)
    }
  }
  return d
}

export function levenshtein(a: string, b: string): number {
  return tabla(a, b)[a.length][b.length]
}

/** Diferencia carácter por carácter entre lo escrito y lo esperado. */
export function diferencia(escrito: string, esperado: string): OpDiff[] {
  const a = [...escrito]
  const b = [...esperado]
  const d = tabla(escrito, esperado)
  // La tabla usa índices de unidades UTF-16; los textos normalizados son BMP.
  const ops: OpDiff[] = []
  let i = a.length
  let j = b.length
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && a[i - 1] === b[j - 1] && d[i][j] === d[i - 1][j - 1]) {
      ops.push({ tipo: 'igual', escrito: a[i - 1], esperado: b[j - 1] })
      i--
      j--
    } else if (i > 0 && j > 0 && d[i][j] === d[i - 1][j - 1] + 1) {
      ops.push({ tipo: 'cambia', escrito: a[i - 1], esperado: b[j - 1] })
      i--
      j--
    } else if (i > 0 && d[i][j] === d[i - 1][j] + 1) {
      ops.push({ tipo: 'sobra', escrito: a[i - 1], esperado: '' })
      i--
    } else {
      ops.push({ tipo: 'falta', escrito: '', esperado: b[j - 1] })
      j--
    }
  }
  return ops.reverse()
}

/** Cuántos errores de un carácter se toleran como "casi" según el largo. */
function tolerancia(largo: number): number {
  if (largo < 5) return 0
  return Math.max(1, Math.floor(largo / 15))
}

/** Califica un texto libre contra una o varias respuestas aceptadas. */
export function calificarTexto(
  entrada: string,
  aceptadas: string | string[],
  reglas: Reglas = {},
): Resultado {
  const lista = Array.isArray(aceptadas) ? aceptadas : [aceptadas]
  const escrito = normalizar(entrada, reglas)
  let mejor = { dist: Infinity, idx: 0, norm: '' }
  lista.forEach((r, idx) => {
    const norm = normalizar(r, reglas)
    const dist = levenshtein(escrito, norm)
    if (dist < mejor.dist) mejor = { dist, idx, norm }
  })
  const correcta = lista[mejor.idx]
  if (mejor.dist === 0) return { estado: 'correcto', correcta }
  const palabrasConError = contarPalabrasConError(escrito, mejor.norm)
  if (
    mejor.dist <= tolerancia(mejor.norm.length) &&
    palabrasConError.maxPorPalabra <= 1 &&
    escrito.split(' ').length === mejor.norm.split(' ').length
  ) {
    return { estado: 'casi', correcta, diff: diferencia(escrito, mejor.norm) }
  }
  return { estado: 'incorrecto', correcta, diff: diferencia(escrito, mejor.norm) }
}

/** Mayor distancia encontrada en una sola palabra (para exigir 1 error por palabra larga). */
function contarPalabrasConError(a: string, b: string) {
  const pa = a.split(' ')
  const pb = b.split(' ')
  let maxPorPalabra = 0
  for (let k = 0; k < Math.min(pa.length, pb.length); k++) {
    const dist = levenshtein(pa[k], pb[k])
    // Un error en palabra corta (menos de 5 letras) no cuenta como "casi".
    const efectiva = dist > 0 && pb[k].length < 5 ? 2 : dist
    maxPorPalabra = Math.max(maxPorPalabra, efectiva)
  }
  return { maxPorPalabra }
}

/** Compara una opción elegida (sin tolerancia de errores). */
export function calificarOpcion(
  elegida: string,
  aceptadas: string | string[],
  reglas: Reglas = {},
): Resultado {
  const lista = Array.isArray(aceptadas) ? aceptadas : [aceptadas]
  const ok = lista.some((r) => normalizar(r, reglas) === normalizar(elegida, reglas))
  return { estado: ok ? 'correcto' : 'incorrecto', correcta: lista[0] }
}
