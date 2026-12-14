import { NavLink, Link } from 'react-router-dom'

const link = ({ isActive }) =>
  `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
    isActive ? 'bg-violet text-white' : 'hover:bg-ink/10'
  }`

export default function Navbar() {
  return (
    <header className="bg-white border-b border-ink/15">
      <nav className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-2">
        <Link to="/" className="text-xl font-bold tracking-tight">
          Multiverso
        </Link>
        <div className="flex gap-1">
          <NavLink to="/" end className={link}>Início</NavLink>
          <NavLink to="/personagens" className={link}>Personagens</NavLink>
          <NavLink to="/sobre" className={link}>Sobre</NavLink>
        </div>
      </nav>
    </header>
  )
}
