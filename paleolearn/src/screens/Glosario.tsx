// Glosario de abreviaturas con buscador.
import { useState } from 'react'
import Pantalla from '../components/Pantalla'
import TextoAntiguo from '../components/TextoAntiguo'
import glosario from '../content/glosario.json'
import { normalizar } from '../lib/calificar'

interface Entrada {
  abreviatura: string
  desarrollo: string
  transcripcion: string
  tipo: string
  nota: string
}

export default function Glosario() {
  const [busca, setBusca] = useState('')
  const q = normalizar(busca)
  const lista = (glosario as Entrada[]).filter((e) =>
    !q ? true : normalizar(`${e.abreviatura} ${e.desarrollo} ${e.transcripcion} ${e.tipo}`).includes(q),
  )

  return (
    <Pantalla>
      <div className="space-y-4">
        <h1 className="text-2xl font-extrabold">Glosario de abreviaturas</h1>
        <input
          type="search"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Buscar: dho, señor, letras voladas…"
          aria-label="Buscar en el glosario"
          className="w-full rounded-2xl border-2 border-borde bg-white px-4 py-3 outline-none focus:border-sepia"
        />
        <ul className="space-y-3">
          {lista.map((e) => (
            <li key={e.abreviatura} className="rounded-2xl border-2 border-borde bg-white p-3">
              <div className="flex items-baseline justify-between gap-2">
                <TextoAntiguo texto={e.abreviatura} className="text-3xl text-sepia-osc" />
                <span className="rounded-full bg-papel px-2 py-0.5 text-[10px] font-bold text-tinta-suave uppercase">{e.tipo}</span>
              </div>
              <p className="text-lg font-bold">{e.desarrollo}</p>
              <p className="font-mono text-sm text-tinta-suave">{e.transcripcion}</p>
              {e.nota && <p className="mt-1 text-sm">{e.nota}</p>}
            </li>
          ))}
          {lista.length === 0 && <li className="text-center text-tinta-suave">Sin resultados.</li>}
        </ul>
      </div>
    </Pantalla>
  )
}
