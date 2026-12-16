// Contrato común de los componentes de ejercicio.
import type { ComponentType } from 'react'
import type { Reglas, Resultado } from '../types'

export interface PropsEjercicio<E, R> {
  ejercicio: E
  reglas: Reglas
  respuesta: R | undefined
  setRespuesta: (r: R | undefined) => void
  /** true una vez que se pulsó "Comprobar". */
  revisado: boolean
}

export interface DefEjercicio<E, R> {
  Componente: ComponentType<PropsEjercicio<E, R>>
  /** Consigna por defecto si el JSON no trae "enunciado". */
  consigna: string
  lista: (ej: E, r: R | undefined) => boolean
  evaluar: (ej: E, r: R, reglas: Reglas) => Resultado
}
