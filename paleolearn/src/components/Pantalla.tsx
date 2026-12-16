// Marco común de las pantallas principales: barra superior, contenido y navegación.
import type { ReactNode } from 'react'
import BarraSuperior from './BarraSuperior'
import NavInferior from './NavInferior'

export default function Pantalla({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-full flex-col">
      <BarraSuperior />
      <main className="flex-1 px-4 py-4">{children}</main>
      <NavInferior />
    </div>
  )
}
