// Diálogo de confirmación propio (en lugar de window.confirm).
import BotonPrincipal from './BotonPrincipal'

interface Props {
  abierto: boolean
  titulo: string
  texto: string
  aceptar: string
  cancelar: string
  peligro?: boolean
  onAceptar: () => void
  onCancelar: () => void
}

export default function Confirmacion({ abierto, titulo, texto, aceptar, cancelar, peligro, onAceptar, onCancelar }: Props) {
  if (!abierto) return null
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-tinta/50 p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirmacion-titulo"
      onClick={onCancelar}
      onKeyDown={(e) => e.key === 'Escape' && onCancelar()}
    >
      <div className="animar-subir w-full max-w-md space-y-3 rounded-3xl bg-pergamino p-5" onClick={(e) => e.stopPropagation()}>
        <h2 id="confirmacion-titulo" className="text-xl font-extrabold">{titulo}</h2>
        <p className="text-tinta-suave">{texto}</p>
        <BotonPrincipal autoFocus onClick={onCancelar}>{cancelar}</BotonPrincipal>
        <BotonPrincipal variante={peligro ? 'error' : 'secundario'} onClick={onAceptar}>
          {aceptar}
        </BotonPrincipal>
      </div>
    </div>
  )
}
