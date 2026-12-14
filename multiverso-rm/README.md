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

| Desktop | Mobile |
|---|---|
| ![Desktop](<img width="1912" height="919" alt="image" src="https://github.com/user-attachments/assets/49b7ea3f-9162-4d9a-9d20-aeb83922b9ef" />
) | ![Mobile](./screenshots/mobile.png) |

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

ESCREVA_AQUI_SUA_RESPOSTA
