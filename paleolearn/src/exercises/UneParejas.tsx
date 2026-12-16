// Tipo 4: «Une las parejas» — grafía antigua o abreviatura con su forma moderna.
import { useState } from 'react'
import Consigna from '../components/Consigna'
import OpcionBoton, { type EstadoOpcion } from '../components/OpcionBoton'
import TextoAntiguo from '../components/TextoAntiguo'
import { mezclar } from '../lib/mezclar'
import type { EjUneParejas } from '../types'
import type { DefEjercicio, PropsEjercicio } from './tipos'

/** Respuesta: para cada índice de la izquierda, el índice (original) de la derecha elegido. */
type Uniones = Record<number, number>

const COLORES = ['#3f6a8a', '#8a4f7d', '#5b7a3a', '#b07d1a', '#6b5b95', '#2f7f7a']

function UneParejas({ ejercicio, respuesta, setRespuesta, revisado }: PropsEjercicio<EjUneParejas, Uniones>) {
  const uniones = respuesta ?? {}
  const [izq] = useState(() => mezclar(ejercicio.parejas.map((_, i) => i)))
  const [der] = useState(() => mezclar(ejercicio.parejas.map((_, i) => i)))
  const [activa, setActiva] = useState<number | null>(null)

  // Orden en que se formaron las uniones, para asignar colores estables.
  const ordenUnion = Object.keys(uniones).map(Number)
  const colorDe = (i: number) => COLORES[ordenUnion.indexOf(i) % COLORES.length]
  const izqDeDerecha = (d: number) => {
    const k = Object.entries(uniones).find(([, v]) => v === d)
    return k ? Number(k[0]) : null
  }

  const tocarIzq = (i: number) => {
    if (i in uniones) {
      const copia = { ...uniones }
      delete copia[i]
      setRespuesta(copia)
      setActiva(i)
      return
    }
    setActiva(activa === i ? null : i)
  }

  const tocarDer = (d: number) => {
    const ocupada = izqDeDerecha(d)
    if (ocupada !== null) {
      const copia = { ...uniones }
      delete copia[ocupada]
      setRespuesta(copia)
      return
    }
    if (activa === null) return
    setRespuesta({ ...uniones, [activa]: d })
    setActiva(null)
  }

  const estado = (unida: boolean, ok: boolean, sel: boolean): EstadoOpcion => {
    if (revisado) return ok ? 'correcta' : 'incorrecta'
    if (sel) return 'elegida'
    return unida ? 'normal' : 'normal'
  }

  return (
    <div className="space-y-5">
      <Consigna texto={ejercicio.enunciado ?? def.consigna} />
      <p className="text-sm text-tinta-suave">Toca un elemento de la izquierda y luego su pareja. Toca una pareja ya unida para deshacerla.</p>
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-3">
          {izq.map((i) => {
            const unida = i in uniones
            return (
              <OpcionBoton
                key={i}
                estado={estado(unida, uniones[i] === i, activa === i)}
                disabled={revisado}
                onClick={() => tocarIzq(i)}
                className="relative min-h-14 text-xl"
              >
                {unida && !revisado && <Punto color={colorDe(i)} />}
                {ejercicio.izquierdaAntigua ? <TextoAntiguo texto={ejercicio.parejas[i][0]} /> : ejercicio.parejas[i][0]}
              </OpcionBoton>
            )
          })}
        </div>
        <div className="flex flex-col gap-3">
          {der.map((d) => {
            const i = izqDeDerecha(d)
            return (
              <OpcionBoton
                key={d}
                estado={estado(i !== null, i === d, false)}
                disabled={revisado}
                onClick={() => tocarDer(d)}
                className="relative min-h-14 text-base"
              >
                {i !== null && !revisado && <Punto color={colorDe(i)} />}
                {ejercicio.parejas[d][1]}
              </OpcionBoton>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function Punto({ color }: { color: string }) {
  return <span aria-hidden className="absolute top-1 left-1 h-3 w-3 rounded-full" style={{ backgroundColor: color }} />
}

const def: DefEjercicio<EjUneParejas, Uniones> = {
  Componente: UneParejas,
  consigna: 'Une las parejas',
  lista: (ej, r) => Boolean(r) && Object.keys(r!).length === ej.parejas.length,
  evaluar: (ej, r) => {
    const ok = ej.parejas.every((_, i) => r[i] === i)
    return {
      estado: ok ? 'correcto' : 'incorrecto',
      correcta: ej.parejas.map(([a, b]) => `${a.replace('^', '')} = ${b}`).join(' · '),
    }
  },
}
export default def
