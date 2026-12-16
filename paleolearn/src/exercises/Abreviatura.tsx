// Tipo 3: «Desata la abreviatura» — elegir o escribir la forma completa.
import Consigna from '../components/Consigna'
import ListaOpciones from '../components/ListaOpciones'
import Muestra from '../components/Muestra'
import RespuestaLibre from '../components/RespuestaLibre'
import { calificarOpcion, calificarTexto } from '../lib/calificar'
import type { EjAbreviatura } from '../types'
import type { DefEjercicio, PropsEjercicio } from './tipos'

function Abreviatura({ ejercicio, respuesta, setRespuesta, revisado }: PropsEjercicio<EjAbreviatura, string>) {
  return (
    <div className="space-y-5">
      <Consigna texto={ejercicio.enunciado ?? def.consigna} />
      <Muestra muestra={ejercicio.texto} estilo={ejercicio.estilo} />
      {ejercicio.opciones ? (
        <ListaOpciones
          opciones={ejercicio.opciones}
          correctas={ejercicio.respuesta}
          elegida={respuesta}
          onElegir={setRespuesta}
          revisado={revisado}
        />
      ) : (
        <>
          <RespuestaLibre valor={respuesta ?? ''} onCambio={setRespuesta} disabled={revisado} placeholder="Escribe la forma completa…" />
          <p className="text-xs text-tinta-suave">Puedes marcar las letras desatadas entre corchetes: q[ue].</p>
        </>
      )}
    </div>
  )
}

const def: DefEjercicio<EjAbreviatura, string> = {
  Componente: Abreviatura,
  consigna: 'Desata la abreviatura',
  lista: (_ej, r) => Boolean(r?.trim()),
  evaluar: (ej, r, reglas) =>
    ej.opciones ? calificarOpcion(r, ej.respuesta, reglas) : calificarTexto(r, ej.respuesta, reglas),
}
export default def
