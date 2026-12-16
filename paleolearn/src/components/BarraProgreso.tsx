interface Props {
  valor: number
  color?: string
  alto?: string
}

/** Barra de progreso redondeada (valor de 0 a 1). */
export default function BarraProgreso({ valor, color = 'bg-exito', alto = 'h-4' }: Props) {
  const pct = Math.round(Math.max(0, Math.min(1, valor)) * 100)
  return (
    <div
      className={`w-full overflow-hidden rounded-full bg-borde ${alto}`}
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className={`h-full rounded-full ${color} transition-all duration-300`} style={{ width: `${pct}%` }} />
    </div>
  )
}
