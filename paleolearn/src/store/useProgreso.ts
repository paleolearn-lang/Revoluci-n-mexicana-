// Estado del progreso (XP, vidas, racha, meta, lecciones), guardado en localStorage.
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { diasEntre, fechaLocal } from '../lib/fecha'

export const VIDAS_MAX = 5
export const RECARGA_MS = 30 * 60 * 1000
export const XP_LECCION = 10
export const XP_PERFECTA = 5
export const METAS = [10, 20, 30, 50] as const

export interface Pendiente {
  leccionId: string
  indice: number
}

export interface RegistroLeccion {
  veces: number
  mejorPrecision: number
}

interface Estado {
  xpTotal: number
  xpPorDia: Record<string, number>
  rachaDias: number
  ultimaFecha: string | null
  vidas: number
  /** Momento desde el que se cuenta la próxima recarga de vida. */
  ultimaRecarga: number
  metaDiaria: number
  completadas: Record<string, RegistroLeccion>
  pendientes: Pendiente[]

  recargarVidas: (ahora?: number) => void
  perderVida: () => void
  ganarVida: () => void
  agregarPendiente: (p: Pendiente) => void
  quitarPendiente: (p: Pendiente) => void
  /** Registra una lección o práctica terminada y devuelve la XP ganada. */
  terminarSesion: (datos: {
    leccionId: string | null
    precision: number
    perfecta: boolean
    repaso: boolean
  }) => number
  setMeta: (meta: number) => void
  reiniciar: () => void
}

const inicial = {
  xpTotal: 0,
  xpPorDia: {} as Record<string, number>,
  rachaDias: 0,
  ultimaFecha: null as string | null,
  vidas: VIDAS_MAX,
  ultimaRecarga: Date.now(),
  metaDiaria: 20,
  completadas: {} as Record<string, RegistroLeccion>,
  pendientes: [] as Pendiente[],
}

export const useProgreso = create<Estado>()(
  persist(
    (set, get) => ({
      ...inicial,

      recargarVidas: (ahora = Date.now()) => {
        const { vidas, ultimaRecarga } = get()
        if (vidas >= VIDAS_MAX) return
        const ganadas = Math.floor((ahora - ultimaRecarga) / RECARGA_MS)
        if (ganadas <= 0) return
        const nuevas = Math.min(VIDAS_MAX, vidas + ganadas)
        set({
          vidas: nuevas,
          ultimaRecarga: nuevas >= VIDAS_MAX ? ahora : ultimaRecarga + ganadas * RECARGA_MS,
        })
      },

      perderVida: () => {
        const { vidas } = get()
        if (vidas <= 0) return
        // Si estaba llena, la cuenta de recarga empieza ahora.
        set({ vidas: vidas - 1, ...(vidas === VIDAS_MAX ? { ultimaRecarga: Date.now() } : {}) })
      },

      ganarVida: () => set((s) => ({ vidas: Math.min(VIDAS_MAX, s.vidas + 1) })),

      agregarPendiente: (p) =>
        set((s) =>
          s.pendientes.some((x) => x.leccionId === p.leccionId && x.indice === p.indice)
            ? s
            : { pendientes: [...s.pendientes, p] },
        ),

      quitarPendiente: (p) =>
        set((s) => ({
          pendientes: s.pendientes.filter(
            (x) => !(x.leccionId === p.leccionId && x.indice === p.indice),
          ),
        })),

      terminarSesion: ({ leccionId, precision, perfecta, repaso }) => {
        const s = get()
        const hoy = fechaLocal()
        const xp = XP_LECCION + (perfecta ? XP_PERFECTA : 0)

        let rachaDias = s.rachaDias
        if (s.ultimaFecha !== hoy) {
          rachaDias = s.ultimaFecha && diasEntre(s.ultimaFecha, hoy) === 1 ? s.rachaDias + 1 : 1
        }

        const completadas = { ...s.completadas }
        if (leccionId) {
          const previo = completadas[leccionId]
          completadas[leccionId] = {
            veces: (previo?.veces ?? 0) + 1,
            mejorPrecision: Math.max(previo?.mejorPrecision ?? 0, precision),
          }
        }

        set({
          xpTotal: s.xpTotal + xp,
          xpPorDia: { ...s.xpPorDia, [hoy]: (s.xpPorDia[hoy] ?? 0) + xp },
          rachaDias,
          ultimaFecha: hoy,
          completadas,
          // Repasar una lección vieja (o practicar) devuelve una vida.
          vidas: repaso ? Math.min(VIDAS_MAX, s.vidas + 1) : s.vidas,
        })
        return xp
      },

      setMeta: (meta) => set({ metaDiaria: meta }),

      reiniciar: () => set({ ...inicial, ultimaRecarga: Date.now() }),
    }),
    { name: 'paleolearn-progreso', version: 1 },
  ),
)

/** Racha visible: se pierde si pasó más de un día sin practicar. */
export function rachaVigente(rachaDias: number, ultimaFecha: string | null): number {
  if (!ultimaFecha) return 0
  return diasEntre(ultimaFecha, fechaLocal()) <= 1 ? rachaDias : 0
}
