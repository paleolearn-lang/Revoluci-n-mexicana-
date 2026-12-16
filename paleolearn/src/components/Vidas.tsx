// Contador de vidas con el tiempo para la próxima.
import { useEffect, useState } from 'react'
import { RECARGA_MS, VIDAS_MAX, useProgreso } from '../store/useProgreso'

export default function Vidas({ mostrarTiempo = true }: { mostrarTiempo?: boolean }) {
  const vidas = useProgreso((s) => s.vidas)
  const ultimaRecarga = useProgreso((s) => s.ultimaRecarga)
  const [ahora, setAhora] = useState(() => Date.now())

  useEffect(() => {
    if (vidas >= VIDAS_MAX) return
    const id = setInterval(() => setAhora(Date.now()), 1000)
    return () => clearInterval(id)
  }, [vidas])

  const faltan = Math.max(0, RECARGA_MS - (ahora - ultimaRecarga))
  const min = Math.floor(faltan / 60000)
  const seg = Math.floor((faltan % 60000) / 1000)

  return (
    <div className="flex items-center gap-1 font-extrabold text-error" aria-label={`${vidas} vidas`}>
      <span aria-hidden className="text-xl">❤️</span>
      <span>{vidas}</span>
      {mostrarTiempo && vidas < VIDAS_MAX && (
        <span className="ml-1 text-xs font-semibold text-tinta-suave">
          {min}:{String(seg).padStart(2, '0')}
        </span>
      )}
    </div>
  )
}
