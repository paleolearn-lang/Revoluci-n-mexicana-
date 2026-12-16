// Tipos compartidos de contenido y calificación.

/** Estilo de letra con que se dibuja una muestra de ejemplo. */
export type EstiloLetra = 'humanistica' | 'procesal'

/** Reglas de transcripción de cada lección. */
export interface Reglas {
  /** Tratar u y v como la misma letra. */
  uv?: boolean
  /** Tratar i, j (e y vocálica) como la misma letra. */
  ij?: boolean
}

interface Base {
  /** Texto de la consigna; si falta se usa el del tipo de ejercicio. */
  enunciado?: string
  explicacion: string
}

/** Una imagen real o, si no hay, una muestra de texto en fuente antigua. */
interface ConMuestra {
  imagen?: string
  /** Texto para dibujar con fuente antigua. Usa ^ para letras voladas: "d^ho". */
  muestra?: string
  estilo?: EstiloLetra
}

export interface EjOpcionLetra extends Base, ConMuestra {
  tipo: 'opcion_letra'
  opciones: string[]
  /** Dibujar las opciones con fuente antigua. */
  opcionesAntiguas?: boolean
  respuesta: string
}

export interface EjTranscribe extends Base, ConMuestra {
  tipo: 'transcribe_palabra'
  respuesta: string | string[]
}

export interface EjAbreviatura extends Base {
  tipo: 'abreviatura'
  texto: string
  estilo?: EstiloLetra
  opciones?: string[]
  respuesta: string | string[]
}

export interface EjUneParejas extends Base {
  tipo: 'une_parejas'
  /** Cada pareja: [antigua, moderna]. */
  parejas: [string, string][]
  /** Si la columna izquierda se dibuja con fuente antigua. */
  izquierdaAntigua?: boolean
}

export interface EjCompletaRenglon extends Base, ConMuestra {
  tipo: 'completa_renglon'
  /** Renglón con huecos marcados así: "Sepan {{quantos}} esta carta". */
  renglon: string
}

export interface EjOrdenaPalabras extends Base, ConMuestra {
  tipo: 'ordena_palabras'
  /** Palabras en el orden correcto. */
  palabras: string[]
  distractores?: string[]
}

export interface EjLeeFecha extends Base, ConMuestra {
  tipo: 'lee_fecha'
  opciones?: string[]
  respuesta: string | string[]
}

export type Ejercicio =
  | EjOpcionLetra
  | EjTranscribe
  | EjAbreviatura
  | EjUneParejas
  | EjCompletaRenglon
  | EjOrdenaPalabras
  | EjLeeFecha

export type TipoEjercicio = Ejercicio['tipo']

export interface Leccion {
  id: string
  unidad: number
  titulo: string
  reglas?: Reglas
  ejercicios: Ejercicio[]
}

export interface Unidad {
  numero: number
  titulo: string
  descripcion: string
  color: string
  lecciones: string[]
}

/** Operación de una diferencia carácter por carácter. */
export interface OpDiff {
  tipo: 'igual' | 'sobra' | 'falta' | 'cambia'
  /** Lo que escribió la persona (vacío si falta). */
  escrito: string
  /** Lo esperado (vacío si sobra). */
  esperado: string
}

export interface Resultado {
  estado: 'correcto' | 'casi' | 'incorrecto'
  /** Respuesta correcta para mostrar. */
  correcta: string
  diff?: OpDiff[]
}

/** Un ejercicio dentro de una sesión, con su origen para el repaso. */
export interface ItemSesion {
  ejercicio: Ejercicio
  reglas: Reglas
  leccionId: string
  indice: number
}
