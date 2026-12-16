// Tipo 1: «¿Qué letra es?» — recorte de imagen y 4 opciones.
import Consigna from '../components/Consigna'
import ListaOpciones from '../components/ListaOpciones'
import Muestra from '../components/Muestra'
import { calificarOpcion } from '../lib/calificar'
import type { EjOpcionLetra } from '../types'
import type { DefEjercicio, PropsEjercicio } from './tipos'

function OpcionLetra({ ejercicio, respuesta, setRespuesta, revisado }: PropsEjercicio<EjOpcionLetra, string>) {
  return (
    <div className="space-y-5">
      <Consigna texto={ejercicio.enunciado ?? def.consigna} />
      <Muestra imagen={ejercicio.imagen} muestra={ejercicio.muestra} estilo={ejercicio.estilo} />
      <ListaOpciones
        opciones={ejercicio.opciones}
        correctas={ejercicio.respuesta}
        elegida={respuesta}
        onElegir={setRespuesta}
        revisado={revisado}
        antiguas={ejercicio.opcionesAntiguas}
        estilo={ejercicio.estilo}
      />
    </div>
  )
}

const def: DefEjercicio<EjOpcionLetra, string> = {
  Componente: OpcionLetra,
  consigna: '¿Qué letra es?',
  lista: (_ej, r) => Boolean(r),
  evaluar: (ej, r) => calificarOpcion(r, ej.respuesta),
}
export default def
