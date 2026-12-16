// Resultado de la lección: XP, precisión y tiempo.
import { useNavigate } from 'react-router-dom'
import BotonPrincipal from '../components/BotonPrincipal'
import Estadistica from '../components/Estadistica'
import Mascota from '../components/Mascota'

export interface DatosResultado {
  xp: number
  precision: number
  segundos: number
  perfecta: boolean
  vidaGanada: boolean
  practica: boolean
}

export default function Resultado({ datos }: { datos: DatosResultado }) {
  const navegar = useNavigate()
  const min = Math.floor(datos.segundos / 60)
  const seg = datos.segundos % 60
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 text-center">
      <Mascota animo="feliz" tamano={130} className="animar-rebote" />
      <h1 className="text-3xl font-extrabold text-oro-osc">
        {datos.practica ? '¡Práctica terminada!' : datos.perfecta ? '¡Lección perfecta!' : '¡Lección terminada!'}
      </h1>
      <div className="grid w-full grid-cols-3 gap-3">
        <Estadistica etiqueta="XP" valor={`+${datos.xp}`} color="#d8a031" />
        <Estadistica etiqueta="Precisión" valor={`${Math.round(datos.precision * 100)}%`} color="#4f8a2b" />
        <Estadistica etiqueta="Tiempo" valor={`${min}:${String(seg).padStart(2, '0')}`} color="#3f6a8a" />
      </div>
      {datos.perfecta && <p className="text-sm font-bold text-exito-osc">+5 XP de bonificación por no tener errores</p>}
      {datos.vidaGanada && <p className="text-sm font-bold text-error">❤️ Recuperaste una vida por repasar</p>}
      <div className="w-full pt-4">
        <BotonPrincipal autoFocus onClick={() => navegar('/', { replace: true })}>
          Continuar
        </BotonPrincipal>
      </div>
    </div>
  )
}
