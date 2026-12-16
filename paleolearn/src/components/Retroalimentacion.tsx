// Barra inferior con el resultado del ejercicio y el botón para continuar.
import type { Resultado } from '../types'
import BotonPrincipal from './BotonPrincipal'
import DiffResaltado from './DiffResaltado'

interface Props {
  resultado: Resultado
  explicacion: string
  onContinuar: () => void
}

export default function Retroalimentacion({ resultado, explicacion, onContinuar }: Props) {
  const { estado } = resultado
  const fondo = estado === 'correcto' ? 'bg-exito-fondo' : estado === 'casi' ? 'bg-casi-fondo' : 'bg-error-fondo'
  const color = estado === 'correcto' ? 'text-exito-osc' : estado === 'casi' ? 'text-oro-osc' : 'text-error-osc'
  const titulo = estado === 'correcto' ? '¡Correcto!' : estado === 'casi' ? '¡Casi! Ojo con un detalle' : 'Respuesta correcta:'
  return (
    <div className={`animar-subir pb-seguro ${fondo} space-y-3 px-4 pt-4`} role="status" aria-live="polite">
      <div className={`flex items-center gap-2 text-xl font-extrabold ${color}`}>
        <span aria-hidden className="text-2xl">{estado === 'correcto' ? '✔' : estado === 'casi' ? '≈' : '✘'}</span>
        <span>{titulo}</span>
      </div>
      {estado === 'incorrecto' && <p className={`text-lg font-bold ${color}`}>{resultado.correcta}</p>}
      {resultado.diff && resultado.diff.length > 0 && <DiffResaltado ops={resultado.diff} />}
      <p className="text-sm text-tinta">{explicacion}</p>
      <BotonPrincipal
        variante={estado === 'correcto' ? 'exito' : estado === 'casi' ? 'casi' : 'error'}
        onClick={onContinuar}
        autoFocus
      >
        Continuar
      </BotonPrincipal>
    </div>
  )
}
