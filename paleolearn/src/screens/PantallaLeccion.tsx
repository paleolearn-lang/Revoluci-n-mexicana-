// Lección o práctica: barra de progreso, ejercicio y botón "Comprobar".
import { useMemo, useRef, useState, type FormEvent } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import BarraProgreso from '../components/BarraProgreso'
import BotonPrincipal from '../components/BotonPrincipal'
import Confirmacion from '../components/Confirmacion'
import Retroalimentacion from '../components/Retroalimentacion'
import SinVidas from '../components/SinVidas'
import Vidas from '../components/Vidas'
import { estaDesbloqueada, itemsDeLeccion, lecciones } from '../content'
import { defDe } from '../exercises'
import { construirPractica } from '../lib/practica'
import { useProgreso } from '../store/useProgreso'
import type { ItemSesion, Resultado as ResultadoEj } from '../types'
import Resultado, { type DatosResultado } from './Resultado'

interface Props {
  modo: 'leccion' | 'practica'
}

export default function PantallaLeccion({ modo }: Props) {
  const { id = '' } = useParams()
  const practica = modo === 'practica'
  const leccion = practica ? null : lecciones[id]

  // La sesión se arma una sola vez al entrar.
  const [inicial] = useState(() => {
    const s = useProgreso.getState()
    return {
      items: leccion ? itemsDeLeccion(leccion) : construirPractica(s.pendientes, s.completadas),
      desbloqueada: leccion ? estaDesbloqueada(leccion.id, s.completadas) : true,
      yaCompletada: leccion ? Boolean(s.completadas[leccion.id]) : false,
      sinVidas: !practica && s.vidas <= 0,
    }
  })

  if (!practica && (!leccion || !inicial.desbloqueada)) return <Navigate to="/" replace />
  if (inicial.sinVidas) return <SinVidas />
  if (inicial.items.length === 0) return <Navigate to="/practicar" replace />

  return (
    <Sesion
      key={id}
      items={inicial.items}
      practica={practica}
      leccionId={leccion?.id ?? null}
      repaso={practica || inicial.yaCompletada}
    />
  )
}

interface PropsSesion {
  items: ItemSesion[]
  practica: boolean
  leccionId: string | null
  repaso: boolean
}

function Sesion({ items, practica, leccionId, repaso }: PropsSesion) {
  const navegar = useNavigate()
  const perderVida = useProgreso((s) => s.perderVida)
  const agregarPendiente = useProgreso((s) => s.agregarPendiente)
  const quitarPendiente = useProgreso((s) => s.quitarPendiente)
  const terminarSesion = useProgreso((s) => s.terminarSesion)

  const [cola, setCola] = useState<number[]>(() => items.map((_, i) => i))
  const [pos, setPos] = useState(0)
  const [respuesta, setRespuesta] = useState<unknown>(undefined)
  const [resultado, setResultado] = useState<ResultadoEj | null>(null)
  const [resueltos, setResueltos] = useState<Set<number>>(() => new Set())
  const [fallados, setFallados] = useState<Set<number>>(() => new Set())
  const [errores, setErrores] = useState(0)
  const [fin, setFin] = useState<DatosResultado | null>(null)
  const [sinVidas, setSinVidas] = useState(false)
  const [confirmarSalida, setConfirmarSalida] = useState(false)
  const inicio = useRef(Date.now())

  const idx = cola[pos]
  const item = items[idx]
  const def = useMemo(() => defDe(item.ejercicio), [item])
  const lista = def.lista(item.ejercicio, respuesta)

  const comprobar = () => {
    if (!lista || resultado) return
    const r = def.evaluar(item.ejercicio, respuesta, item.reglas)
    setResultado(r)
    const origen = { leccionId: item.leccionId, indice: item.indice }
    if (r.estado === 'incorrecto') {
      setErrores((e) => e + 1)
      setFallados((s) => new Set(s).add(idx))
      setCola((c) => [...c, idx]) // vuelve al final de la lección
      agregarPendiente(origen)
      if (!practica) perderVida()
      navigator.vibrate?.(120)
    } else {
      setResueltos((s) => new Set(s).add(idx))
      if (practica) quitarPendiente(origen)
    }
  }

  const continuar = () => {
    if (!practica && useProgreso.getState().vidas <= 0) {
      setSinVidas(true)
      return
    }
    if (pos + 1 >= cola.length) {
      const precision = (items.length - fallados.size) / items.length
      const perfecta = errores === 0
      const xp = terminarSesion({ leccionId, precision, perfecta, repaso })
      setFin({
        xp,
        precision,
        perfecta,
        segundos: Math.round((Date.now() - inicio.current) / 1000),
        vidaGanada: repaso,
        practica,
      })
      return
    }
    setPos(pos + 1)
    setRespuesta(undefined)
    setResultado(null)
  }

  const enviar = (e: FormEvent) => {
    e.preventDefault()
    if (resultado) continuar()
    else comprobar()
  }

  const salir = () => {
    if (pos === 0 && !resultado) return navegar('/')
    setConfirmarSalida(true)
  }

  if (sinVidas) return <SinVidas />
  if (fin) return <Resultado datos={fin} />

  const Componente = def.Componente
  return (
    <form onSubmit={enviar} className="flex min-h-full flex-col">
      <header className="flex items-center gap-3 px-4 pt-4 pb-2">
        <button type="button" onClick={salir} aria-label="Salir" className="text-2xl font-bold text-tinta-suave">
          ✕
        </button>
        <BarraProgreso valor={resueltos.size / items.length} />
        {practica ? (
          <span className="rounded-full bg-papel px-2 py-0.5 text-xs font-bold text-sepia">Práctica</span>
        ) : (
          <Vidas mostrarTiempo={false} />
        )}
      </header>

      {cola.indexOf(idx) !== pos && (
        <p className="px-4 text-xs font-bold text-casi uppercase">↻ Error anterior</p>
      )}

      <main className={`flex-1 px-4 py-4 ${resultado?.estado === 'incorrecto' ? 'animar-sacudir' : ''}`}>
        <Componente
          key={`${pos}-${idx}`}
          ejercicio={item.ejercicio}
          reglas={item.reglas}
          respuesta={respuesta}
          setRespuesta={setRespuesta}
          revisado={Boolean(resultado)}
        />
      </main>

      <footer className="sticky bottom-0">
        {resultado ? (
          <Retroalimentacion resultado={resultado} explicacion={item.ejercicio.explicacion} onContinuar={continuar} />
        ) : (
          <div className="pb-seguro border-t-2 border-borde bg-pergamino px-4 pt-4">
            <BotonPrincipal type="submit" variante="exito" disabled={!lista}>
              Comprobar
            </BotonPrincipal>
          </div>
        )}
      </footer>
      <Confirmacion
        abierto={confirmarSalida}
        titulo="¿Salir de la lección?"
        texto="Perderás el avance de esta sesión."
        cancelar="Seguir aprendiendo"
        aceptar="Salir"
        peligro
        onCancelar={() => setConfirmarSalida(false)}
        onAceptar={() => navegar('/')}
      />
    </form>
  )
}
