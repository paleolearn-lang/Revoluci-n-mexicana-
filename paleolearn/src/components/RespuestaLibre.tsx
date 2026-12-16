// Campo de texto para transcribir, con teclas especiales.
import { useRef } from 'react'
import TecladoEspecial from './TecladoEspecial'

interface Props {
  valor: string
  onCambio: (v: string) => void
  disabled?: boolean
  placeholder?: string
  inputMode?: 'text' | 'numeric'
}

export default function RespuestaLibre({ valor, onCambio, disabled, placeholder = 'Escribe lo que lees…', inputMode = 'text' }: Props) {
  const ref = useRef<HTMLInputElement>(null)

  const insertar = (t: string) => {
    const el = ref.current
    if (!el) return onCambio(valor + t)
    const ini = el.selectionStart ?? valor.length
    const fin = el.selectionEnd ?? valor.length
    onCambio(valor.slice(0, ini) + t + valor.slice(fin))
    requestAnimationFrame(() => {
      el.focus()
      el.setSelectionRange(ini + t.length, ini + t.length)
    })
  }

  return (
    <div className="space-y-2">
      <input
        ref={ref}
        type="text"
        value={valor}
        disabled={disabled}
        inputMode={inputMode}
        onChange={(e) => onCambio(e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        aria-label="Tu respuesta"
        className="w-full rounded-2xl border-2 border-borde bg-white px-4 py-3 text-lg outline-none focus:border-sepia disabled:bg-papel"
      />
      {inputMode === 'text' && <TecladoEspecial onTecla={insertar} disabled={disabled} />}
    </div>
  )
}
