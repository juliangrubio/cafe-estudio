import { Route, Routes } from 'react-router-dom'
import Shell from './components/Shell'
import Home from './pages/Home'
import Mesa from './pages/Mesa'
import Leer from './pages/Leer'
import Dia from './pages/Dia'
import Biblia from './pages/Biblia'
import Estudio from './pages/Estudio'
import Curso from './pages/Curso'
import Leccion from './pages/Leccion'
import Rutas from './pages/Rutas'
import Tiempo from './pages/Tiempo'
import Comunidad from './pages/Comunidad'
import Creativo from './pages/Creativo'
import Recursos from './pages/Recursos'
import Recordatorios from './pages/Recordatorios'
import Certificados from './pages/Certificados'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Shell />}>
        <Route index element={<Home />} />
        <Route path="mesa" element={<Mesa />} />
        <Route path="leer" element={<Leer />} />
        <Route path="leer/:day" element={<Dia />} />
        <Route path="biblia" element={<Biblia />} />
        <Route path="biblia/:book" element={<Biblia />} />
        <Route path="biblia/:book/:chapter" element={<Biblia />} />
        <Route path="estudio" element={<Estudio />} />
        <Route path="estudio/:id" element={<Curso />} />
        <Route path="estudio/:id/:n" element={<Leccion />} />
        <Route path="rutas" element={<Rutas />} />
        <Route path="linea-del-tiempo" element={<Tiempo />} />
        <Route path="comunidad" element={<Comunidad />} />
        <Route path="creativo" element={<Creativo />} />
        <Route path="recursos" element={<Recursos />} />
        <Route path="recordatorios" element={<Recordatorios />} />
        <Route path="certificados" element={<Certificados />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
