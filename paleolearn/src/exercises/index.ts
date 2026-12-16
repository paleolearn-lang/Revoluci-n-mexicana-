// Registro de tipos de ejercicio: componente, consigna y forma de calificar.
import type { Ejercicio, TipoEjercicio } from '../types'
import type { DefEjercicio } from './tipos'
import OpcionLetra from './OpcionLetra'
import TranscribePalabra from './TranscribePalabra'
import Abreviatura from './Abreviatura'
import UneParejas from './UneParejas'
import CompletaRenglon from './CompletaRenglon'
import OrdenaPalabras from './OrdenaPalabras'
import LeeFecha from './LeeFecha'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const registro: Record<TipoEjercicio, DefEjercicio<any, any>> = {
  opcion_letra: OpcionLetra,
  transcribe_palabra: TranscribePalabra,
  abreviatura: Abreviatura,
  une_parejas: UneParejas,
  completa_renglon: CompletaRenglon,
  ordena_palabras: OrdenaPalabras,
  lee_fecha: LeeFecha,
}

export function defDe(ej: Ejercicio) {
  return registro[ej.tipo]
}
