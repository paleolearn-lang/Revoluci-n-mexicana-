// Arma una sesión de práctica con los errores pendientes (y repaso si faltan).
import { itemDe, lecciones } from '../content'
import type { ItemSesion } from '../types'
import type { Pendiente } from '../store/useProgreso'
import { mezclar } from './mezclar'

export const TAMANO_PRACTICA = 8

export function construirPractica(pendientes: Pendiente[], completadas: Record<string, unknown>): ItemSesion[] {
  const items = pendientes
    .slice(0, TAMANO_PRACTICA)
    .map((p) => itemDe(p.leccionId, p.indice))
    .filter((x): x is ItemSesion => x !== null)

  if (items.length < TAMANO_PRACTICA) {
    const usados = new Set(items.map((i) => `${i.leccionId}#${i.indice}`))
    const extra = mezclar(
      Object.keys(completadas)
        .filter((id) => lecciones[id])
        .flatMap((id) => lecciones[id].ejercicios.map((_, k) => itemDe(id, k)!))
        .filter((i) => !usados.has(`${i.leccionId}#${i.indice}`)),
    )
    items.push(...extra.slice(0, TAMANO_PRACTICA - items.length))
  }
  return items
}
