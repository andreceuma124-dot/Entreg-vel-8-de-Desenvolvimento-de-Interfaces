export default function About() {
  return (
    <section className="max-w-2xl">
      <h1 className="text-3xl font-bold mb-4">Sobre o projeto</h1>
      <p className="mb-3">
        O Multiverso é um catálogo de personagens de Rick and Morty. Ele foi criado como projeto final
        para praticar React, Tailwind CSS, React Router e o consumo de uma API pública.
      </p>
      <p>
        Os dados vêm da{' '}
        <a className="underline" href="https://rickandmortyapi.com" target="_blank" rel="noreferrer">
          Rick and Morty API
        </a>
        , gratuita e sem necessidade de chave de acesso.
      </p>
    </section>
  )
}
