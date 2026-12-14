import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import CharacterCard from '../components/CharacterCard.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

export default function Home() {
  const [featured, setFeatured] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch('https://rickandmortyapi.com/api/character/1,2,3,4')
      .then((r) => {
        if (!r.ok) throw new Error('falha')
        return r.json()
      })
      .then((data) => setFeatured(data))
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      <section className="py-8 md:py-14">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight max-w-3xl leading-tight">
          Todos os personagens do multiverso, em um só lugar.
        </h1>
        <p className="mt-4 text-lg max-w-xl text-ink/80">
          Pesquise, filtre por status e abra a ficha de cada personagem de Rick and Morty.
        </p>
        <Link
          to="/personagens"
          className="inline-block mt-6 px-5 py-3 rounded-lg bg-orange text-ink font-bold hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          Ver personagens
        </Link>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Em destaque</h2>
        {loading && <Loading />}
        {error && <ErrorMessage />}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {featured.map((c) => (
            <CharacterCard key={c.id} character={c} />
          ))}
        </div>
      </section>
    </>
  )
}
