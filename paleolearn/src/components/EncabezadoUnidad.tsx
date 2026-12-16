import type { Unidad } from '../types'

export default function EncabezadoUnidad({ unidad }: { unidad: Unidad }) {
  return (
    <div className="rounded-2xl px-4 py-3 text-white shadow" style={{ backgroundColor: unidad.color }}>
      <p className="text-xs font-bold tracking-wider uppercase opacity-80">Unidad {unidad.numero}</p>
      <h2 className="text-xl font-extrabold">{unidad.titulo}</h2>
      <p className="text-sm opacity-90">{unidad.descripcion}</p>
    </div>
  )
}
