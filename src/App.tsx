import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'

const VacanzeSportive = lazy(() => import('./pages/VacanzeSportive'))
const Calcetto = lazy(() => import('./pages/Calcetto'))
const Kit = lazy(() => import('./pages/Kit'))
const ViaggiFamiglia = lazy(() => import('./pages/ViaggiFamiglia'))
const ChiSiamo = lazy(() => import('./pages/ChiSiamo'))
const Contatti = lazy(() => import('./pages/Contatti'))
const Pagamento = lazy(() => import('./pages/Pagamento'))
const InfoUtili = lazy(() => import('./pages/InfoUtili'))
const Condizioni = lazy(() => import('./pages/Condizioni'))
const Privacy = lazy(() => import('./pages/Privacy'))
const CookiePolicy = lazy(() => import('./pages/CookiePolicy'))
const NotFound = lazy(() => import('./pages/NotFound'))

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="loading" aria-busy="true" />}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="vacanze-sportive" element={<VacanzeSportive />} />
            <Route path="calcetto" element={<Calcetto />} />
            <Route path="kit" element={<Kit />} />
            <Route path="viaggi-in-famiglia" element={<ViaggiFamiglia />} />
            <Route path="chi-siamo" element={<ChiSiamo />} />
            <Route path="contatti" element={<Contatti />} />
            <Route path="modalita-di-pagamento" element={<Pagamento />} />
            <Route path="info-utili" element={<InfoUtili />} />
            <Route path="condizioni-generali" element={<Condizioni />} />
            <Route path="privacy" element={<Privacy />} />
            <Route path="cookie-policy" element={<CookiePolicy />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
