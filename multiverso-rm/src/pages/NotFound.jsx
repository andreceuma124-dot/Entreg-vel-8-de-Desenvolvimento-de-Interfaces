import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="py-16 text-center">
      <h1 className="text-4xl font-bold mb-3">Página não encontrada</h1>
      <p className="mb-6">O endereço que você abriu não existe neste universo.</p>
      <Link to="/" className="underline">Voltar ao início</Link>
    </section>
  )
}
