// Inicio: camino de unidades con nodos en zigzag que se desbloquean en orden.
import { Fragment } from 'react'
import EncabezadoUnidad from '../components/EncabezadoUnidad'
import Mascota from '../components/Mascota'
import NodoLeccion, { type EstadoNodo } from '../components/NodoLeccion'
import Pantalla from '../components/Pantalla'
import { estaDesbloqueada, lecciones, ordenLecciones, unidades } from '../content'
import { useProgreso } from '../store/useProgreso'

const ZIGZAG = [0, 45, 70, 45, 0, -45, -70, -45]

export default function Inicio() {
  const completadas = useProgreso((s) => s.completadas)
  const actual = ordenLecciones.find((id) => !completadas[id])

  const estadoDe = (id: string): EstadoNodo =>
    completadas[id] ? 'completada' : id === actual && estaDesbloqueada(id, completadas) ? 'actual' : 'bloqueada'

  let k = 0
  return (
    <Pantalla>
      {!actual && (
        <div className="mb-4 flex items-center gap-3 rounded-2xl border-2 border-oro bg-white p-3">
          <Mascota tamano={56} />
          <p className="text-sm font-semibold">¡Terminaste todas las lecciones disponibles! Repasa en «Practicar» mientras llegan más.</p>
        </div>
      )}
      <div className="space-y-6">
        {unidades.map((u) => {
          const ids = u.lecciones.filter((id) => lecciones[id])
          return (
            <section key={u.numero} className="space-y-6">
              <EncabezadoUnidad unidad={u} />
              {ids.length === 0 ? (
                <p className="rounded-xl border-2 border-dashed border-borde py-4 text-center text-sm font-semibold text-tinta-suave">
                  🔒 Próximamente
                </p>
              ) : (
                <div className="flex flex-col items-center gap-5">
                  {ids.map((id) => (
                    <Fragment key={id}>
                      <NodoLeccion
                        id={id}
                        titulo={lecciones[id].titulo}
                        estado={estadoDe(id)}
                        color={u.color}
                        desplazamiento={ZIGZAG[k++ % ZIGZAG.length]}
                      />
                    </Fragment>
                  ))}
                </div>
              )}
            </section>
          )
        })}
      </div>
    </Pantalla>
  )
}
