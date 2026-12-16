// Tipo 7: «Lee la fecha o la cifra» — números romanos, cifras y fórmulas de fecha.
import Consigna from '../components/Consigna'
import ListaOpciones from '../components/ListaOpciones'
import Muestra from '../components/Muestra'
import RespuestaLibre from '../components/RespuestaLibre'
import { calificarOpcion, calificarTexto } from '../lib/calificar'
import type { EjLeeFecha } from '../types'
import type { DefEjercicio, PropsEjercicio } from './tipos'

function LeeFecha({ ejercicio, respuesta, setRespuesta, revisado }: PropsEjercicio<EjLeeFecha, string>) {
  const soloNumero = !Array.isArray(ejercicio.respuesta) && /^\d+$/.test(ejercicio.respuesta)
  return (
    <div className="space-y-5">
      <Consigna texto={ejercicio.enunciado ?? def.consigna} />
      <Muestra imagen={ejercicio.imagen} muestra={ejercicio.muestra} estilo={ejercicio.estilo} />
      {ejercicio.opciones ? (
        <ListaOpciones
          opciones={ejercicio.opciones}
          correctas={ejercicio.respuesta}
          elegida={respuesta}
          onElegir={setRespuesta}
          revisado={revisado}
        />
      ) : (
        <RespuestaLibre
          valor={respuesta ?? ''}
          onCambio={setRespuesta}
          disabled={revisado}
          inputMode={soloNumero ? 'numeric' : 'text'}
          placeholder={soloNumero ? 'Escribe el número…' : 'Escribe la fecha…'}
        />
      )}
    </div>
  )
}

const def: DefEjercicio<EjLeeFecha, string> = {
  Componente: LeeFecha,
  consigna: 'Lee la fecha o la cifra',
  lista: (_ej, r) => Boolean(r?.trim()),
  evaluar: (ej, r, reglas) => {
    const limpio = r.replace(/(\d)[\s.](?=\d{3}\b)/g, '$1')
    return ej.opciones ? calificarOpcion(r, ej.respuesta, reglas) : calificarTexto(limpio, ej.respuesta, reglas)
  },
}
export default def
