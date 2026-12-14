export function Loading() {
  return <p role="status" className="py-12 text-center text-ink/70">Carregando…</p>
}

export function ErrorMessage({ message }) {
  return (
    <p role="alert" className="py-12 text-center text-red-700">
      {message || 'Não foi possível carregar os dados. Verifique sua conexão e tente de novo.'}
    </p>
  )
}
