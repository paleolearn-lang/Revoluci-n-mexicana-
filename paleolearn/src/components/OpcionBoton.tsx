import type { ReactNode } from 'react'

export type EstadoOpcion = 'normal' | 'elegida' | 'correcta' | 'incorrecta' | 'apagada'

const estilos: Record<EstadoOpcion, string> = {
  normal: 'border-borde bg-white text-tinta',
  elegida: 'border-sepia bg-papel text-sepia-osc',
  correcta: 'border-exito bg-exito-fondo text-exito-osc',
  incorrecta: 'border-error bg-error-fondo text-error-osc',
  apagada: 'border-borde bg-pergamino text-tinta-suave opacity-60',
}

interface Props {
  estado?: EstadoOpcion
  onClick?: () => void
  disabled?: boolean
  children: ReactNode
  className?: string
}

/** Ficha seleccionable para opciones, parejas y palabras. */
export default function OpcionBoton({ estado = 'normal', onClick, disabled, children, className = '' }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={estado === 'elegida'}
      className={`btn-relieve rounded-xl border-2 px-3 py-3 text-lg font-semibold ${estilos[estado]} ${className}`}
    >
      {children}
    </button>
  )
}
