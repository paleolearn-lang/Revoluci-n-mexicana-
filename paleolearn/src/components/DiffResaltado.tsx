// Muestra la diferencia entre lo escrito y lo esperado, letra por letra.
import type { OpDiff } from '../types'

export default function DiffResaltado({ ops }: { ops: OpDiff[] }) {
  return (
    <div className="space-y-1 font-mono text-base">
      <div>
        <span className="mr-2 text-xs font-sans text-tinta-suave">Escribiste:</span>
        {ops.map((o, i) =>
          o.tipo === 'igual' ? (
            <span key={i}>{o.escrito}</span>
          ) : o.tipo === 'falta' ? null : (
            <span key={i} className="rounded bg-error/25 text-error-osc line-through decoration-2">
              {o.escrito === ' ' ? '␣' : o.escrito}
            </span>
          ),
        )}
      </div>
      <div>
        <span className="mr-2 text-xs font-sans text-tinta-suave">Esperado:</span>
        {ops.map((o, i) =>
          o.tipo === 'igual' ? (
            <span key={i}>{o.esperado}</span>
          ) : o.tipo === 'sobra' ? null : (
            <span key={i} className="rounded bg-exito/25 font-bold text-exito-osc underline decoration-2">
              {o.esperado === ' ' ? '␣' : o.esperado}
            </span>
          ),
        )}
      </div>
    </div>
  )
}
