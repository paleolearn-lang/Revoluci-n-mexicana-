// Nodo circular del camino de unidades.
import { useNavigate } from 'react-router-dom'

export type EstadoNodo = 'completada' | 'actual' | 'bloqueada'

interface Props {
  id: string
  titulo: string
  estado: EstadoNodo
  color: string
  desplazamiento: number
}

export default function NodoLeccion({ id, titulo, estado, color, desplazamiento }: Props) {
  const navegar = useNavigate()
  const bloqueada = estado === 'bloqueada'
  const fondo = bloqueada ? '#d9ccb4' : estado === 'completada' ? '#d8a031' : color
  const borde = bloqueada ? '#bfae8e' : estado === 'completada' ? '#a87612' : 'rgba(0,0,0,0.3)'

  return (
    <div className="flex flex-col items-center" style={{ transform: `translateX(${desplazamiento}px)` }}>
      {estado === 'actual' && (
        <div className="animar-rebote mb-1 rounded-xl border-2 border-borde bg-white px-3 py-1 text-xs font-extrabold text-sepia uppercase shadow">
          Empezar
        </div>
      )}
      <button
        type="button"
        disabled={bloqueada}
        onClick={() => navegar(`/leccion/${id}`)}
        aria-label={`${titulo}${bloqueada ? ' (bloqueada)' : estado === 'completada' ? ' (completada)' : ''}`}
        className="btn-relieve flex h-18 w-18 items-center justify-center rounded-full border-b-[6px] text-3xl text-white shadow-md"
        style={{ backgroundColor: fondo, borderColor: borde }}
      >
        <span aria-hidden>{bloqueada ? '🔒' : estado === 'completada' ? '✔' : '✒️'}</span>
      </button>
      <p className={`mt-1 max-w-32 text-center text-xs font-bold ${bloqueada ? 'text-tinta-suave' : 'text-tinta'}`}>
        {titulo}
      </p>
    </div>
  )
}
