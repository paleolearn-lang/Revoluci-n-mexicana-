// Tipo 2: «Transcribe la palabra» — imagen y respuesta escrita.
import Consigna from '../components/Consigna'
import Muestra from '../components/Muestra'
import RespuestaLibre from '../components/RespuestaLibre'
import { calificarTexto } from '../lib/calificar'
import type { EjTranscribe } from '../types'
import type { DefEjercicio, PropsEjercicio } from './tipos'

function TranscribePalabra({ ejercicio, respuesta, setRespuesta, revisado }: PropsEjercicio<EjTranscribe, string>) {
  return (
    <div className="space-y-5">
      <Consigna texto={ejercicio.enunciado ?? def.consigna} />
      <Muestra imagen={ejercicio.imagen} muestra={ejercicio.muestra} estilo={ejercicio.estilo} />
      <RespuestaLibre valor={respuesta ?? ''} onCambio={setRespuesta} disabled={revisado} />
    </div>
  )
}

const def: DefEjercicio<EjTranscribe, string> = {
  Componente: TranscribePalabra,
  consigna: 'Transcribe la palabra',
  lista: (_ej, r) => Boolean(r?.trim()),
  evaluar: (ej, r, reglas) => calificarTexto(r, ej.respuesta, reglas),
}
export default def
