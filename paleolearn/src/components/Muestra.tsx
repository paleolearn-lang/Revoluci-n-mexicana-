// Recorte de documento: imagen real o, si no hay, una grafía de ejemplo en fuente antigua.
import type { EstiloLetra } from '../types'
import TextoAntiguo from './TextoAntiguo'

interface Props {
  imagen?: string
  muestra?: string
  estilo?: EstiloLetra
  alt?: string
}

export default function Muestra({ imagen, muestra, estilo, alt = 'Fragmento de documento' }: Props) {
  if (!imagen && !muestra) return null
  const largo = muestra?.length ?? 0
  const tamano = largo <= 2 ? 'text-8xl' : largo <= 10 ? 'text-5xl' : largo <= 24 ? 'text-3xl' : 'text-2xl'
  return (
    <figure className="relative mx-auto w-full rounded-2xl border-2 border-borde bg-papel p-4 shadow-inner">
      {imagen ? (
        <img src={imagen} alt={alt} className="mx-auto max-h-48 w-full object-contain" />
      ) : (
        <div className="flex min-h-28 items-center justify-center text-center leading-snug break-words text-tinta">
          <TextoAntiguo texto={muestra!} estilo={estilo} className={tamano} />
        </div>
      )}
      {!imagen && (
        <span className="absolute top-2 right-2 rounded-full bg-sepia/10 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-sepia uppercase">
          Ejemplo
        </span>
      )}
    </figure>
  )
}
