import type { ButtonHTMLAttributes } from 'react'

type Variante = 'primario' | 'exito' | 'error' | 'casi' | 'secundario'

const estilos: Record<Variante, string> = {
  primario: 'bg-sepia border-sepia-osc text-white',
  exito: 'bg-exito border-exito-osc text-white',
  error: 'bg-error border-error-osc text-white',
  casi: 'bg-casi border-oro-osc text-white',
  secundario: 'bg-white border-borde text-sepia',
}

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: Variante
}

export default function BotonPrincipal({ variante = 'primario', className = '', type = 'button', ...resto }: Props) {
  return (
    <button
      type={type}
      {...resto}
      className={`btn-relieve w-full rounded-2xl border-2 px-4 py-3 text-base font-extrabold tracking-wide uppercase disabled:cursor-not-allowed disabled:border-borde disabled:bg-borde disabled:text-tinta-suave ${estilos[variante]} ${className}`}
    />
  )
}
