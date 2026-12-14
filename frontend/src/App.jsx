import { BrowserRouter, Routes, Route, useLocation } from 'react-router'
import { useEffect } from 'react'
import Header from './Header'
import Footer from './Footer'
import Home from './Home'
import Search from './Search'
import Tutorial from './Tutorial'
import { refreshImpact } from './impact'
import './App.css'

// Trois écrans, comme la maquette : point d'entrée, recherche et filtrage,
// consultation d'un tutoriel. L'en-tête et le pied de page sont communs.
function Page() {
  const location = useLocation()

  useEffect(() => {
    refreshImpact()
  }, [location.pathname])

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/tutorials/:id" element={<Tutorial />} />
      </Routes>
      <Footer />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Page />
    </BrowserRouter>
  )
}

export default App
