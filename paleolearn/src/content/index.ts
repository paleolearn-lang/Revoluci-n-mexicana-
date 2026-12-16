// Carga del contenido desde los JSON (sin backend).
import type { Leccion, Unidad, Ejercicio, ItemSesion } from '../types'
import unidadesJson from './unidades.json'

const modulos = import.meta.glob<Leccion>('./lecciones/*.json', { eager: true, import: 'default' })

export const lecciones: Record<string, Leccion> = Object.fromEntries(
  Object.values(modulos).map((l) => [l.id, l]),
)

export const unidades: Unidad[] = unidadesJson as Unidad[]

/** Todas las lecciones en el orden del camino. */
export const ordenLecciones: string[] = unidades.flatMap((u) =>
  u.lecciones.filter((id) => lecciones[id]),
)

/** Una lección está desbloqueada si es la primera o la anterior ya se completó. */
export function estaDesbloqueada(id: string, completadas: Record<string, unknown>): boolean {
  const i = ordenLecciones.indexOf(id)
  if (i <= 0) return i === 0
  return Boolean(completadas[ordenLecciones[i - 1]])
}

export function itemsDeLeccion(leccion: Leccion): ItemSesion[] {
  return leccion.ejercicios.map((ejercicio: Ejercicio, indice) => ({
    ejercicio,
    reglas: leccion.reglas ?? {},
    leccionId: leccion.id,
    indice,
  }))
}

export function itemDe(leccionId: string, indice: number): ItemSesion | null {
  const l = lecciones[leccionId]
  const ejercicio = l?.ejercicios[indice]
  if (!ejercicio) return null
  return { ejercicio, reglas: l.reglas ?? {}, leccionId, indice }
}
