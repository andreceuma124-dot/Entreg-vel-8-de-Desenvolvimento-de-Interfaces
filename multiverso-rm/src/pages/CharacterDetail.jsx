import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Loading, ErrorMessage } from '../components/Status.jsx'

const genders = { Male: 'Masculino', Female: 'Feminino', Genderless: 'Sem gênero', unknown: 'Desconhecido' }
const statuses = { Alive: 'Vivo', Dead: 'Morto', unknown: 'Desconhecido' }

export default function CharacterDetail() {
  const { id } = useParams()
  const [character, setCharacter] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setLoading(true)
    setError('')
    fetch(`https://rickandmortyapi.com/api/character/${id}`)
      .then((r) => {
        if (r.status === 404) throw new Error('Personagem não encontrado.')
        if (!r.ok) throw new Error('Não foi possível carregar o personagem.')
        return r.json()
      })
      .then(setCharacter)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <Loading />
  if (error) {
    return (
      <>
        <ErrorMessage message={error} />
        <p className="text-center"><Link className="underline" to="/personagens">Voltar à lista</Link></p>
      </>
    )
  }

  const info = [
    ['Status', statuses[character.status]],
    ['Espécie', character.species],
    ['Gênero', genders[character.gender]],
    ['Origem', character.origin.name],
    ['Localização', character.location.name],
    ['Episódios', character.episode.length],
  ]

  return (
    <>
      <Link to="/personagens" className="underline text-sm">Voltar à lista</Link>
      <article className="mt-4 grid md:grid-cols-[320px_1fr] gap-8 items-start">
        <img src={character.image} alt={character.name} className="w-full max-w-xs rounded-xl border border-ink/10" />
        <div>
          <h1 className="text-4xl font-bold">{character.name}</h1>
          <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {info.map(([label, value]) => (
              <div key={label} className="bg-white rounded-lg p-3 border border-ink/10">
                <dt className="text-sm text-ink/70">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </article>
    </>
  )
}
