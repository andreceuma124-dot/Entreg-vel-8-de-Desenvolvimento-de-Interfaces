import { Link } from 'react-router-dom'

const statusStyle = {
  Alive: 'bg-emerald-100 text-emerald-800',
  Dead: 'bg-red-100 text-red-800',
  unknown: 'bg-slate-200 text-slate-700',
}
const statusLabel = { Alive: 'Vivo', Dead: 'Morto', unknown: 'Desconhecido' }

export default function CharacterCard({ character }) {
  return (
    <Link
      to={`/personagens/${character.id}`}
      className="group block bg-white rounded-xl overflow-hidden border border-ink/10 hover:border-violet focus-visible:outline-2 focus-visible:outline-violet"
    >
      <img src={character.image} alt={character.name} loading="lazy" className="w-full aspect-square object-cover" />
      <div className="p-3">
        <h3 className="font-bold truncate">{character.name}</h3>
        <p className="text-sm text-ink/70 truncate">{character.species}</p>
        <span className={`inline-block mt-2 px-2 py-0.5 rounded-full text-xs font-medium ${statusStyle[character.status]}`}>
          {statusLabel[character.status]}
        </span>
      </div>
    </Link>
  )
}
