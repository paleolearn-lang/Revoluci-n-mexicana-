// Tipo 5: «Completa el renglón» — renglón transcrito con huecos y la imagen arriba.
import Consigna from '../components/Consigna'
import Muestra from '../components/Muestra'
import { calificarTexto } from '../lib/calificar'
import type { EjCompletaRenglon, Resultado } from '../types'
import type { DefEjercicio, PropsEjercicio } from './tipos'

type Parte = { texto: string } | { hueco: string; n: number }

export function partirRenglon(renglon: string): Parte[] {
  const partes: Parte[] = []
  let n = 0
  renglon.split(/(\{\{[^}]+\}\})/).forEach((p) => {
    if (!p) return
    const m = p.match(/^\{\{([^}]+)\}\}$/)
    if (m) partes.push({ hueco: m[1], n: n++ })
    else partes.push({ texto: p })
  })
  return partes
}

function CompletaRenglon({ ejercicio, reglas, respuesta, setRespuesta, revisado }: PropsEjercicio<EjCompletaRenglon, string[]>) {
  const partes = partirRenglon(ejercicio.renglon)
  const valores = respuesta ?? []

  const cambiar = (n: number, v: string) => {
    const copia = [...valores]
    copia[n] = v
    setRespuesta(copia)
  }

  return (
    <div className="space-y-5">
      <Consigna texto={ejercicio.enunciado ?? def.consigna} />
      <Muestra imagen={ejercicio.imagen} muestra={ejercicio.muestra} estilo={ejercicio.estilo} />
      <p className="text-lg leading-[2.6rem]">
        {partes.map((p, i) => {
          if ('texto' in p) return <span key={i}>{p.texto}</span>
          const estado = revisado ? calificarTexto(valores[p.n] ?? '', p.hueco, reglas).estado : null
          const color =
            estado === 'correcto'
              ? 'border-exito bg-exito-fondo'
              : estado === 'casi'
                ? 'border-casi bg-casi-fondo'
                : estado === 'incorrecto'
                  ? 'border-error bg-error-fondo'
                  : 'border-sepia bg-white'
          return (
            <input
              key={i}
              value={valores[p.n] ?? ''}
              onChange={(e) => cambiar(p.n, e.target.value)}
              disabled={revisado}
              aria-label={`Hueco ${p.n + 1}`}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
              className={`mx-1 rounded-lg border-b-4 border-2 px-2 py-0.5 text-center outline-none ${color}`}
              style={{ width: `${Math.max(4, p.hueco.length + 2)}ch` }}
            />
          )
        })}
      </p>
    </div>
  )
}

const def: DefEjercicio<EjCompletaRenglon, string[]> = {
  Componente: CompletaRenglon,
  consigna: 'Completa el renglón',
  lista: (ej, r) => {
    const n = partirRenglon(ej.renglon).filter((p) => 'hueco' in p).length
    return Boolean(r) && r!.length >= n && r!.slice(0, n).every((v) => v?.trim())
  },
  evaluar: (ej, r, reglas): Resultado => {
    const huecos = partirRenglon(ej.renglon).flatMap((p) => ('hueco' in p ? [p] : []))
    const res = huecos.map((h) => calificarTexto(r[h.n] ?? '', h.hueco, reglas))
    const estado = res.some((x) => x.estado === 'incorrecto')
      ? 'incorrecto'
      : res.some((x) => x.estado === 'casi')
        ? 'casi'
        : 'correcto'
    return { estado, correcta: ej.renglon.replace(/\{\{|\}\}/g, '') }
  },
}
export default def
