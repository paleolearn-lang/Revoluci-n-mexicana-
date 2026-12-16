// Dibuja texto en fuente antigua; lo que sigue a ^ (hasta un espacio) va como letra volada.
import type { EstiloLetra } from '../types'

interface Props {
  texto: string
  estilo?: EstiloLetra
  className?: string
}

export function claseFuente(estilo: EstiloLetra = 'humanistica') {
  return estilo === 'procesal' ? 'font-procesal italic' : 'font-antigua'
}

export default function TextoAntiguo({ texto, estilo, className = '' }: Props) {
  const partes = texto.split(/(\^[^\s^]+)/)
  return (
    <span className={`${claseFuente(estilo)} ${className}`}>
      {partes.map((p, i) =>
        p.startsWith('^') ? (
          <sup key={i} className="text-[0.6em] underline decoration-1 underline-offset-2">
            {p.slice(1)}
          </sup>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </span>
  )
}
