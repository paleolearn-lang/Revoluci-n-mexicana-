// Barra superior: racha, XP del día frente a la meta y vidas.
import { Link } from 'react-router-dom'
import { fechaLocal } from '../lib/fecha'
import { rachaVigente, useProgreso } from '../store/useProgreso'
import Vidas from './Vidas'

export default function BarraSuperior() {
  const rachaDias = useProgreso((s) => s.rachaDias)
  const ultimaFecha = useProgreso((s) => s.ultimaFecha)
  const xpHoy = useProgreso((s) => s.xpPorDia[fechaLocal()] ?? 0)
  const meta = useProgreso((s) => s.metaDiaria)
  const racha = rachaVigente(rachaDias, ultimaFecha)
  const hoyActivo = ultimaFecha === fechaLocal()

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between border-b-2 border-borde bg-pergamino/95 px-4 py-2 backdrop-blur">
      <Link to="/perfil" className="flex items-center gap-1 font-extrabold" aria-label={`Racha de ${racha} días`}>
        <span className={`text-2xl ${hoyActivo ? '' : 'grayscale'}`} aria-hidden>🔥</span>
        <span className={hoyActivo ? 'text-oro-osc' : 'text-tinta-suave'}>{racha}</span>
      </Link>
      <Link to="/perfil" className="flex items-center gap-1 font-extrabold text-sepia" aria-label={`${xpHoy} de ${meta} XP hoy`}>
        <span aria-hidden>🪶</span>
        <span>
          {xpHoy}/{meta} XP
        </span>
      </Link>
      <Vidas />
    </header>
  )
}
