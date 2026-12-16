// Revisa que los JSON de las lecciones sean coherentes.
import { describe, expect, it } from 'vitest'
import { lecciones, unidades } from './index'
import { registro } from '../exercises'

describe('contenido', () => {
  it('cada lección listada en una unidad existe', () => {
    for (const u of unidades) for (const id of u.lecciones) expect(lecciones[id], id).toBeDefined()
  })
  it('cada ejercicio tiene un tipo conocido y explicación', () => {
    for (const l of Object.values(lecciones))
      l.ejercicios.forEach((e, i) => {
        expect(registro[e.tipo], `${l.id}#${i}`).toBeDefined()
        expect(e.explicacion, `${l.id}#${i}`).toBeTruthy()
      })
  })
  it('la respuesta de opción múltiple está entre las opciones', () => {
    for (const l of Object.values(lecciones))
      l.ejercicios.forEach((e, i) => {
        if ('opciones' in e && e.opciones) {
          const r = Array.isArray(e.respuesta) ? e.respuesta[0] : e.respuesta
          expect(e.opciones, `${l.id}#${i}`).toContain(r)
        }
      })
  })
})
