// Teclas para caracteres difíciles de escribir en el celular.
const TECLAS = ['ç', 'ñ', '[', ']']

export default function TecladoEspecial({ onTecla, disabled }: { onTecla: (t: string) => void; disabled?: boolean }) {
  return (
    <div className="flex gap-2" aria-label="Caracteres especiales">
      {TECLAS.map((t) => (
        <button
          key={t}
          type="button"
          disabled={disabled}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => onTecla(t)}
          className="btn-relieve h-10 w-10 rounded-lg border-2 border-borde bg-white text-lg font-bold text-sepia disabled:opacity-50"
        >
          {t}
        </button>
      ))}
    </div>
  )
}
