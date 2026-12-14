import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import CharacterCard from '../components/CharacterCard.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

export default function Characters() {
  const [params, setParams] = useSearchParams()
  const name = params.get('nome') || ''
  const status = params.get('status') || ''
  const page = Number(params.get('pagina')) || 1

  const [input, setInput] = useState(name)
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    const query = new URLSearchParams({ page, name, status })
    setLoading(true)
    setError('')

    fetch(`https://rickandmortyapi.com/api/character?${query}`, { signal: controller.signal })
      .then(async (r) => {
        if (r.status === 404) return { results: [], info: { pages: 0 } }
        if (!r.ok) throw new Error('falha')
        return r.json()
      })
      .then((json) => {
        setData(json)
        setLoading(false)
      })
      .catch((e) => {
        if (e.name === 'AbortError') return
        setError('Não foi possível carregar os personagens. Tente novamente.')
        setLoading(false)
      })

    return () => controller.abort()
  }, [name, status, page])

  function update(changes) {
    const next = new URLSearchParams(params)
    Object.entries(changes).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)))
    setParams(next)
  }

  function onSearch(e) {
    e.preventDefault()
    update({ nome: input.trim(), pagina: '' })
  }

  const totalPages = data?.info?.pages || 0

  return (
    <>
      <h1 className="text-3xl font-bold mb-6">Personagens</h1>

      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <form onSubmit={onSearch} className="flex flex-1 gap-2">
          <label htmlFor="busca" className="sr-only">Buscar por nome</label>
          <input
            id="busca"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Buscar por nome"
            className="flex-1 min-w-0 px-3 py-2 rounded-lg border border-ink/20 bg-white"
          />
          <button className="px-4 py-2 rounded-lg bg-violet text-white font-medium hover:brightness-110">
            Buscar
          </button>
        </form>
        <div>
          <label htmlFor="status" className="sr-only">Filtrar por status</label>
          <select
            id="status"
            value={status}
            onChange={(e) => update({ status: e.target.value, pagina: '' })}
            className="w-full md:w-auto px-3 py-2 rounded-lg border border-ink/20 bg-white"
          >
            <option value="">Todos os status</option>
            <option value="alive">Vivo</option>
            <option value="dead">Morto</option>
            <option value="unknown">Desconhecido</option>
          </select>
        </div>
      </div>

      {loading && <Loading />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && data?.results.length === 0 && (
        <p className="py-12 text-center">Nenhum personagem encontrado. Tente outro nome ou status.</p>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {!loading && data?.results.map((c) => <CharacterCard key={c.id} character={c} />)}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            disabled={page <= 1}
            onClick={() => update({ pagina: String(page - 1) })}
            className="px-4 py-2 rounded-lg bg-white border border-ink/20 disabled:opacity-40"
          >
            Anterior
          </button>
          <span className="text-sm">Página {page} de {totalPages}</span>
          <button
            disabled={page >= totalPages}
            onClick={() => update({ pagina: String(page + 1) })}
            className="px-4 py-2 rounded-lg bg-white border border-ink/20 disabled:opacity-40"
          >
            Próxima
          </button>
        </div>
      )}
    </>
  )
}
