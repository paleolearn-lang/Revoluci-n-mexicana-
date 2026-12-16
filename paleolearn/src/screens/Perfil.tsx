// Perfil: racha, XP total, meta diaria y actividad de la semana.
import { useState } from 'react'
import { Link } from 'react-router-dom'
import Confirmacion from '../components/Confirmacion'
import BarraProgreso from '../components/BarraProgreso'
import Estadistica from '../components/Estadistica'
import Mascota from '../components/Mascota'
import Pantalla from '../components/Pantalla'
import { ordenLecciones } from '../content'
import { fechaLocal, ultimosDias } from '../lib/fecha'
import { METAS, rachaVigente, useProgreso } from '../store/useProgreso'

const DIAS = ['D', 'L', 'M', 'M', 'J', 'V', 'S']

export default function Perfil() {
  const s = useProgreso()
  const racha = rachaVigente(s.rachaDias, s.ultimaFecha)
  const xpHoy = s.xpPorDia[fechaLocal()] ?? 0
  const semana = ultimosDias(7)
  const maxSemana = Math.max(s.metaDiaria, ...semana.map((d) => s.xpPorDia[d] ?? 0))
  const hechas = ordenLecciones.filter((id) => s.completadas[id]).length

  const [confirmar, setConfirmar] = useState(false)

  return (
    <Pantalla>
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <Mascota tamano={72} />
          <div>
            <h1 className="text-2xl font-extrabold">Tu perfil</h1>
            <p className="text-sm text-tinta-suave">
              {hechas} de {ordenLecciones.length} lecciones completadas
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <Estadistica etiqueta="Racha" valor={`🔥 ${racha}`} color="#c98a12" />
          <Estadistica etiqueta="XP total" valor={String(s.xpTotal)} color="#7a4b1e" />
          <Estadistica etiqueta="Vidas" valor={`❤️ ${s.vidas}`} color="#c2412d" />
        </div>

        <section className="space-y-2 rounded-2xl border-2 border-borde bg-white p-4">
          <div className="flex justify-between font-bold">
            <span>Meta de hoy</span>
            <span className="text-sepia">
              {xpHoy}/{s.metaDiaria} XP
            </span>
          </div>
          <BarraProgreso valor={xpHoy / s.metaDiaria} color="bg-oro" />
          {xpHoy >= s.metaDiaria && <p className="text-sm font-bold text-exito-osc">¡Meta cumplida!</p>}
        </section>

        <section className="space-y-2">
          <h2 className="font-extrabold">Meta diaria</h2>
          <div className="grid grid-cols-4 gap-2" role="radiogroup" aria-label="Meta diaria">
            {METAS.map((m) => (
              <button
                key={m}
                type="button"
                role="radio"
                aria-checked={s.metaDiaria === m}
                onClick={() => s.setMeta(m)}
                className={`btn-relieve rounded-xl border-2 py-2 font-extrabold ${
                  s.metaDiaria === m ? 'border-sepia bg-papel text-sepia' : 'border-borde bg-white text-tinta-suave'
                }`}
              >
                {m} XP
              </button>
            ))}
          </div>
        </section>

        <section className="space-y-2">
          <h2 className="font-extrabold">Últimos 7 días</h2>
          <div className="flex h-32 items-end justify-between gap-2 rounded-2xl border-2 border-borde bg-white p-3">
            {semana.map((d) => {
              const xp = s.xpPorDia[d] ?? 0
              const [a, m, dia] = d.split('-').map(Number)
              const letra = DIAS[new Date(a, m - 1, dia).getDay()]
              return (
                <div key={d} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                  <span className="text-[10px] font-bold text-tinta-suave">{xp || ''}</span>
                  <div
                    className={`w-full rounded-t-md ${xp >= s.metaDiaria ? 'bg-oro' : 'bg-sepia/40'}`}
                    style={{ height: `${(xp / maxSemana) * 70}%`, minHeight: xp ? 4 : 0 }}
                  />
                  <span className={`text-xs font-bold ${d === fechaLocal() ? 'text-sepia' : 'text-tinta-suave'}`}>{letra}</span>
                </div>
              )
            })}
          </div>
        </section>

        <div className="space-y-2 text-center">
          <Link to="/creditos" className="block font-bold text-sepia underline">
            Créditos de las imágenes y fuentes
          </Link>
          <button type="button" onClick={() => setConfirmar(true)} className="text-sm font-semibold text-error">
            Reiniciar progreso
          </button>
        </div>
      </div>
      <Confirmacion
        abierto={confirmar}
        titulo="¿Borrar todo tu progreso?"
        texto="Se pierden tu XP, tu racha y las lecciones completadas. No se puede deshacer."
        cancelar="Cancelar"
        aceptar="Borrar progreso"
        peligro
        onCancelar={() => setConfirmar(false)}
        onAceptar={() => {
          s.reiniciar()
          setConfirmar(false)
        }}
      />
    </Pantalla>
  )
}
