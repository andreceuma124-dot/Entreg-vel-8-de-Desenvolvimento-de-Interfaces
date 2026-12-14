# Multiverso

Catálogo de personagens de **Rick and Morty**: pesquise por nome, filtre por status e abra a ficha de cada personagem.

## 🔗 Deploy

**Acesse o projeto online: (https://entreg-vel-8-de-desenvolvimento-de-iota.vercel.app)**

Repositório: (https://github.com/andreceuma124-dot/Entreg-vel-8-de-Desenvolvimento-de-Interfaces.git)

## Descrição

O Multiverso consome a [Rick and Morty API](https://rickandmortyapi.com) (pública e sem chave) e mostra os personagens em uma interface responsiva. A busca, o filtro e a página atual ficam na URL, então qualquer resultado pode ser compartilhado por link.

**Funcionalidades**
- Página inicial com personagens em destaque
- Lista com busca por nome, filtro por status e paginação
- Página de detalhes de cada personagem (rota dinâmica)
- Estados de carregamento, erro e "nenhum resultado"
- Layout responsivo (mobile e desktop)
- Redirecionamento de rotas (SPA fallback), sem erro 404 em links diretos

## Prints de tela

| Desktop 
|---|---|
| ![Desktop](<<img width="1895" height="903" alt="image" src="https://github.com/user-attachments/assets/19164fb9-54b7-4862-b1d5-acf475be1a57" />
 />


## Tecnologias

- [React 18](https://react.dev)
- [Vite](https://vite.dev)
- [Tailwind CSS 4](https://tailwindcss.com)
- [React Router 6](https://reactrouter.com)
- [Rick and Morty API](https://rickandmortyapi.com)
- ESLint
- Deploy na Vercel

## Como rodar localmente

```bash
git clone COLE_AQUI_O_LINK_DO_GITHUB
cd multiverso-rm
npm install
npm run dev
```

Abra o endereço mostrado no terminal (normalmente http://localhost:5173).

Para gerar e testar a versão de produção:

```bash
npm run build
npm run preview
```

## Estrutura

```
src/
├── components/   # Navbar, CharacterCard, Status (loading e erro)
├── pages/        # Home, Characters, CharacterDetail, About, NotFound
├── App.jsx       # Rotas
└── main.jsx
```

## Reflexão

> *Qual o impacto de ter um projeto documentado e publicado no seu portfólio como desenvolvedor? Por que o README é a primeira coisa que um recrutador lê?*

Ter um projeto documentado e publicado no portfólio muda bastante a forma como o desenvolvedor é visto. Quando eu deixo o projeto no ar, mostro que sei levar uma ideia até o fim: não só programar no meu computador, mas configurar o deploy, resolver erros de build e garantir que tudo funciona para qualquer pessoa que abrir o link. Isso prova que eu consigo entregar um produto de verdade.

A documentação completa isso. Um código sem explicação obriga quem chega a adivinhar o que ele faz. Com um bom README, qualquer pessoa entende o objetivo do projeto, vê as tecnologias usadas, sabe como rodar e enxerga o resultado nos prints. Isso mostra organização, comunicação e cuidado com quem vai trabalhar comigo, que são qualidades muito valorizadas em equipes.

O README é a primeira coisa que um recrutador lê porque ele é a porta de entrada do repositório. O recrutador tem pouco tempo e muitos candidatos para avaliar, e não vai abrir arquivo por arquivo. Em poucos segundos, o README responde o que é o projeto, que tecnologias eu domino e se o código está bem apresentado. Com o link do deploy logo no topo, ele vê o projeto funcionando sem precisar instalar nada.
