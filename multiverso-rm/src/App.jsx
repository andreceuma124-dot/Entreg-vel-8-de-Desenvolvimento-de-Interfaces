import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import Characters from './pages/Characters.jsx'
import CharacterDetail from './pages/CharacterDetail.jsx'
import About from './pages/About.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/personagens" element={<Characters />} />
          <Route path="/personagens/:id" element={<CharacterDetail />} />
          <Route path="/sobre" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="border-t border-ink/15 py-6 text-center text-sm text-ink/70">
        Dados da{' '}
        <a className="underline" href="https://rickandmortyapi.com" target="_blank" rel="noreferrer">
          Rick and Morty API
        </a>
        . Projeto acadêmico.
      </footer>
    </div>
  )
}
