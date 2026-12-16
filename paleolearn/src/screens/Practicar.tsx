// Practicar: errores pendientes y repaso de lecciones ya hechas.
import { useNavigate } from 'react-router-dom'
import BotonPrincipal from '../components/BotonPrincipal'
import Mascota from '../components/Mascota'
import Pantalla from '../components/Pantalla'
import { lecciones } from '../content'
import { useProgreso } from '../store/useProgreso'

export default function Practicar() {
  const navegar = useNavigate()
  const pendientes = useProgreso((s) => s.pendientes)
  const completadas = useProgreso((s) => s.completadas)
  const hayRepaso = Object.keys(completadas).length > 0
  const puede = pendientes.length > 0 || hayRepaso

  const porLeccion = pendientes.reduce<Record<string, number>>((acc, p) => {
    acc[p.leccionId] = (acc[p.leccionId] ?? 0) + 1
    return acc
  }, {})

  return (
    <Pantalla>
      <div className="space-y-5">
        <div className="flex items-center gap-3">
          <Mascota tamano={72} animo={pendientes.length ? 'neutral' : 'feliz'} />
          <div>
            <h1 className="text-2xl font-extrabold">Practicar</h1>
            <p className="text-sm text-tinta-suave">
              {pendientes.length
                ? `Tienes ${pendientes.length} ejercicio${pendientes.length === 1 ? '' : 's'} por repasar.`
                : hayRepaso
                  ? 'No tienes errores pendientes. Puedes repasar lo aprendido.'
                  : 'Termina una lección para empezar a practicar.'}
            </p>
          </div>
        </div>

        {Object.keys(porLeccion).length > 0 && (
          <ul className="divide-y-2 divide-borde rounded-2xl border-2 border-borde bg-white">
            {Object.entries(porLeccion).map(([id, n]) => (
              <li key={id} className="flex justify-between px-4 py-3">
                <span className="font-semibold">{lecciones[id]?.titulo ?? id}</span>
                <span className="font-bold text-error">{n}</span>
              </li>
            ))}
          </ul>
        )}

        <BotonPrincipal disabled={!puede} onClick={() => navegar('/practicar/sesion')}>
          {pendientes.length ? 'Repasar errores' : 'Repaso general'}
        </BotonPrincipal>
        <p className="text-center text-xs text-tinta-suave">
          Las prácticas no gastan vidas y al terminarlas recuperas una ❤️.
        </p>
      </div>
    </Pantalla>
  )
}
