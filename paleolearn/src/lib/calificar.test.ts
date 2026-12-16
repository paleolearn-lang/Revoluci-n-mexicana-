import { describe, expect, it } from 'vitest'
import { calificarOpcion, calificarTexto, normalizar } from './calificar'

describe('normalizar', () => {
  it('quita mayúsculas, corchetes, acentos y puntuación', () => {
    expect(normalizar('  Q[ue]  dixo, María. ')).toBe('que dixo maria')
  })
  it('conserva ñ y ç y convierte ſ en s', () => {
    expect(normalizar('ſeñor coraçon')).toBe('señor coraçon')
  })
  it('aplica u/v e i/j solo con la regla', () => {
    expect(normalizar('vno')).toBe('vno')
    expect(normalizar('vno', { uv: true })).toBe('uno')
    expect(normalizar('iiij', { ij: true })).toBe('iiii')
  })
})

describe('calificarTexto', () => {
  it('acepta la respuesta exacta y variantes con corchetes', () => {
    expect(calificarTexto('que', ['que', 'q[ue]']).estado).toBe('correcto')
    expect(calificarTexto('q[ue]', 'que').estado).toBe('correcto')
  })
  it('no moderniza: dijo no vale por dixo', () => {
    expect(calificarTexto('dijo', 'dixo').estado).toBe('incorrecto')
  })
  it('un error en palabra larga es "casi" con diferencia', () => {
    const r = calificarTexto('escriuamo', 'escriuano')
    expect(r.estado).toBe('casi')
    expect(r.diff?.some((o) => o.tipo === 'cambia')).toBe(true)
  })
  it('un error en palabra corta es incorrecto', () => {
    expect(calificarTexto('dela', 'de la').estado).toBe('incorrecto')
    expect(calificarTexto('vna', 'vno').estado).toBe('incorrecto')
  })
  it('respeta u/v según la lección', () => {
    expect(calificarTexto('escrivano', 'escriuano', { uv: true }).estado).toBe('correcto')
  })
})

describe('calificarOpcion', () => {
  it('compara sin tolerancia', () => {
    expect(calificarOpcion('s', 's').estado).toBe('correcto')
    expect(calificarOpcion('f', 's').estado).toBe('incorrecto')
  })
})
