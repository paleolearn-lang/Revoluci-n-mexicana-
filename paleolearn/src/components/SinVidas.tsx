import { useNavigate } from 'react-router-dom'
import BotonPrincipal from './BotonPrincipal'
import Mascota from './Mascota'
import Vidas from './Vidas'

/** Aviso cuando se acaban los corazones. */
export default function SinVidas() {
  const navegar = useNavigate()
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
      <Mascota animo="triste" tamano={120} />
      <h1 className="text-2xl font-extrabold">Te quedaste sin vidas</h1>
      <p className="text-tinta-suave">
        Recuperas una vida cada 30 minutos, o al terminar una práctica o repasar una lección que ya hiciste.
      </p>
      <Vidas />
      <div className="w-full space-y-3 pt-4">
        <BotonPrincipal onClick={() => navegar('/practicar/sesion', { replace: true })}>Practicar para recuperar</BotonPrincipal>
        <BotonPrincipal variante="secundario" onClick={() => navegar('/', { replace: true })}>
          Volver al inicio
        </BotonPrincipal>
      </div>
    </div>
  )
}
