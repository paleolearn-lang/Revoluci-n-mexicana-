import { useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import { useProgreso } from './store/useProgreso'
import Inicio from './screens/Inicio'
import PantallaLeccion from './screens/PantallaLeccion'
import Practicar from './screens/Practicar'
import Glosario from './screens/Glosario'
import Perfil from './screens/Perfil'
import Creditos from './screens/Creditos'

export default function App() {
  const recargarVidas = useProgreso((s) => s.recargarVidas)

  // Recupera vidas con el paso del tiempo.
  useEffect(() => {
    recargarVidas()
    const id = setInterval(() => recargarVidas(), 30_000)
    return () => clearInterval(id)
  }, [recargarVidas])

  return (
    <div className="mx-auto flex h-full max-w-md flex-col">
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/leccion/:id" element={<PantallaLeccion modo="leccion" />} />
        <Route path="/practicar" element={<Practicar />} />
        <Route path="/practicar/sesion" element={<PantallaLeccion modo="practica" />} />
        <Route path="/glosario" element={<Glosario />} />
        <Route path="/perfil" element={<Perfil />} />
        <Route path="/creditos" element={<Creditos />} />
      </Routes>
    </div>
  )
}
