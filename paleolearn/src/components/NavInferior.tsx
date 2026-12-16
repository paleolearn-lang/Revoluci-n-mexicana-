import { NavLink } from 'react-router-dom'
import { useProgreso } from '../store/useProgreso'

const enlaces = [
  { a: '/', icono: '🏠', texto: 'Aprender' },
  { a: '/practicar', icono: '🔁', texto: 'Practicar' },
  { a: '/glosario', icono: '📜', texto: 'Glosario' },
  { a: '/perfil', icono: '👤', texto: 'Perfil' },
]

export default function NavInferior() {
  const pendientes = useProgreso((s) => s.pendientes.length)
  return (
    <nav className="pb-seguro sticky bottom-0 z-10 grid grid-cols-4 border-t-2 border-borde bg-pergamino pt-1">
      {enlaces.map((e) => (
        <NavLink
          key={e.a}
          to={e.a}
          end
          className={({ isActive }) =>
            `relative flex flex-col items-center rounded-xl py-1 text-xs font-bold ${
              isActive ? 'bg-papel text-sepia' : 'text-tinta-suave'
            }`
          }
        >
          <span aria-hidden className="text-2xl">{e.icono}</span>
          {e.texto}
          {e.a === '/practicar' && pendientes > 0 && (
            <span className="absolute top-0 right-4 rounded-full bg-error px-1.5 text-[10px] text-white">
              {pendientes}
            </span>
          )}
        </NavLink>
      ))}
    </nav>
  )
}
