// Tipo 6: «Ordena las palabras» — fichas del renglón para acomodar en orden.
import { useState } from 'react'
import Consigna from '../components/Consigna'
import Muestra from '../components/Muestra'
import OpcionBoton from '../components/OpcionBoton'
import { calificarOpcion } from '../lib/calificar'
import { mezclar } from '../lib/mezclar'
import type { EjOrdenaPalabras } from '../types'
import type { DefEjercicio, PropsEjercicio } from './tipos'

/** Respuesta: lista de textos de fichas en el orden elegido. Cada ficha se identifica por su índice en el banco. */
type Orden = { indices: number[]; textos: string[] }

function OrdenaPalabras({ ejercicio, respuesta, setRespuesta, revisado }: PropsEjercicio<EjOrdenaPalabras, Orden>) {
  const [banco] = useState(() => mezclar([...ejercicio.palabras, ...(ejercicio.distractores ?? [])]))
  const elegidas = respuesta?.indices ?? []

  const actualizar = (indices: number[]) =>
    setRespuesta(indices.length ? { indices, textos: indices.map((i) => banco[i]) } : undefined)

  const estadoLinea = revisado
    ? def.evaluar(ejercicio, respuesta ?? { indices: [], textos: [] }, {}).estado === 'correcto'
      ? 'border-exito'
      : 'border-error'
    : 'border-borde'

  return (
    <div className="space-y-5">
      <Consigna texto={ejercicio.enunciado ?? def.consigna} />
      <Muestra imagen={ejercicio.imagen} muestra={ejercicio.muestra} estilo={ejercicio.estilo} />
      <div className={`flex min-h-16 flex-wrap content-start gap-2 border-b-2 pb-3 ${estadoLinea}`} aria-label="Tu renglón">
        {elegidas.map((i) => (
          <OpcionBoton
            key={i}
            disabled={revisado}
            onClick={() => actualizar(elegidas.filter((x) => x !== i))}
            className="py-2 text-base"
          >
            {banco[i]}
          </OpcionBoton>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-2" aria-label="Fichas disponibles">
        {banco.map((p, i) => {
          const usada = elegidas.includes(i)
          return (
            <OpcionBoton
              key={i}
              estado={usada ? 'apagada' : 'normal'}
              disabled={revisado || usada}
              onClick={() => actualizar([...elegidas, i])}
              className={`py-2 text-base ${usada ? 'text-transparent' : ''}`}
            >
              {p}
            </OpcionBoton>
          )
        })}
      </div>
    </div>
  )
}

const def: DefEjercicio<EjOrdenaPalabras, Orden> = {
  Componente: OrdenaPalabras,
  consigna: 'Ordena las palabras',
  lista: (_ej, r) => Boolean(r?.indices.length),
  evaluar: (ej, r, reglas) => calificarOpcion(r.textos.join(' '), ej.palabras.join(' '), reglas),
}
export default def
