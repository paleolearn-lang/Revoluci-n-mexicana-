interface Props {
  etiqueta: string
  valor: string
  color: string
}

/** Tarjeta pequeña con un dato y su etiqueta. */
export default function Estadistica({ etiqueta, valor, color }: Props) {
  return (
    <div className="overflow-hidden rounded-2xl border-2 text-center" style={{ borderColor: color }}>
      <div className="py-1 text-xs font-extrabold text-white uppercase" style={{ backgroundColor: color }}>
        {etiqueta}
      </div>
      <div className="py-3 text-xl font-extrabold" style={{ color }}>
        {valor}
      </div>
    </div>
  )
}
