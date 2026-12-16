// Utilidades de fechas locales (AAAA-MM-DD) para la racha y la meta diaria.

export function fechaLocal(d: Date = new Date()): string {
  const a = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const dia = String(d.getDate()).padStart(2, '0')
  return `${a}-${m}-${dia}`
}

/** Días de diferencia entre dos fechas AAAA-MM-DD (b - a). */
export function diasEntre(a: string, b: string): number {
  const [ya, ma, da] = a.split('-').map(Number)
  const [yb, mb, db] = b.split('-').map(Number)
  const ta = Date.UTC(ya, ma - 1, da)
  const tb = Date.UTC(yb, mb - 1, db)
  return Math.round((tb - ta) / 86_400_000)
}

/** Fechas de los últimos n días, de la más antigua a hoy. */
export function ultimosDias(n: number, hoy: Date = new Date()): string[] {
  return Array.from({ length: n }, (_, k) => {
    const d = new Date(hoy)
    d.setDate(d.getDate() - (n - 1 - k))
    return fechaLocal(d)
  })
}
