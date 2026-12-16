// Créditos: fuente y licencia de cada imagen o recurso.
import { Link } from 'react-router-dom'
import Pantalla from '../components/Pantalla'
import creditos from '../content/creditos.json'

export default function Creditos() {
  return (
    <Pantalla>
      <div className="space-y-4">
        <Link to="/perfil" className="text-sm font-bold text-sepia">
          ← Perfil
        </Link>
        <h1 className="text-2xl font-extrabold">Créditos</h1>
        <p className="rounded-2xl border-2 border-oro bg-casi-fondo p-3 text-sm">{creditos.aviso}</p>
        <ul className="space-y-3">
          {creditos.recursos.map((r) => (
            <li key={r.recurso} className="rounded-2xl border-2 border-borde bg-white p-3 text-sm">
              <p className="font-bold">{r.recurso}</p>
              <p>Autoría: {r.autor}</p>
              <p>Licencia: {r.licencia}</p>
              <p>
                Fuente:{' '}
                <a href={r.url} target="_blank" rel="noreferrer" className="text-sepia underline">
                  {r.fuente}
                </a>
              </p>
              {'nota' in r && r.nota && <p className="mt-1 text-tinta-suave">{r.nota}</p>}
            </li>
          ))}
        </ul>
        <section>
          <h2 className="font-extrabold">Archivos que se usarán para imágenes reales</h2>
          <ul className="list-disc pl-5 text-sm">
            {creditos.fuentesFuturas.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </section>
      </div>
    </Pantalla>
  )
}
