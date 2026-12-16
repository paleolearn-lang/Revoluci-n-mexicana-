// Opciones de respuesta: rejilla 2×2 si son cortas, lista si son largas.
import { useState } from 'react'
import { mezclar } from '../lib/mezclar'
import { normalizar } from '../lib/calificar'
import type { EstiloLetra } from '../types'
import OpcionBoton, { type EstadoOpcion } from './OpcionBoton'
import TextoAntiguo from './TextoAntiguo'

interface Props {
  opciones: string[]
  correctas: string | string[]
  elegida: string | undefined
  onElegir: (o: string) => void
  revisado: boolean
  antiguas?: boolean
  estilo?: EstiloLetra
}

export default function ListaOpciones({ opciones, correctas, elegida, onElegir, revisado, antiguas, estilo }: Props) {
  const [orden] = useState(() => mezclar(opciones))
  const lista = Array.isArray(correctas) ? correctas : [correctas]
  const esCorrecta = (o: string) => lista.some((c) => normalizar(c) === normalizar(o))
  const cortas = opciones.every((o) => o.length <= 6)

  const estadoDe = (o: string): EstadoOpcion => {
    if (!revisado) return o === elegida ? 'elegida' : 'normal'
    if (esCorrecta(o)) return 'correcta'
    if (o === elegida) return 'incorrecta'
    return 'apagada'
  }

  return (
    <div className={cortas ? 'grid grid-cols-2 gap-3' : 'flex flex-col gap-3'}>
      {orden.map((o) => (
        <OpcionBoton
          key={o}
          estado={estadoDe(o)}
          disabled={revisado}
          onClick={() => onElegir(o)}
          className={cortas ? 'py-5 text-3xl' : 'text-left'}
        >
          {antiguas ? <TextoAntiguo texto={o} estilo={estilo} /> : o}
        </OpcionBoton>
      ))}
    </div>
  )
}
