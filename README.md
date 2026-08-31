# 🎬 Prime-Flix

Projeto desenvolvido para fins de estudo, com o objetivo de praticar consumo de API, roteamento e gerenciamento de estado no React.

## 📖 Sobre o projeto

O Prime-Flix é um catálogo de filmes que consome a API do [TMDB (The Movie Database)](https://www.themoviedb.org/), permitindo visualizar filmes em cartaz, acessar detalhes de cada um e salvar favoritos localmente no navegador.

## 🚀 Tecnologias utilizadas

- **React** — construção da interface e componentes
- **React Router DOM** — navegação entre páginas (Home, Detalhes do Filme, Favoritos)
- **Axios** — requisições HTTP para a API do TMDB
- **TMDB API** — dados dos filmes (título, sinopse, avaliação, imagens)
- **localStorage** — persistência da lista de favoritos no navegador
- **CSS** — estilização das páginas

## ⚙️ Funcionalidades

- Listagem dos filmes em cartaz
- Página de detalhes de cada filme (sinopse, avaliação, imagem)
- Salvar filme como favorito
- Remover filme dos favoritos
- Link direto para buscar o trailer no YouTube

## 🎯 Objetivo do projeto

Este projeto foi criado como parte do meu aprendizado em desenvolvimento front-end com React, aplicando na prática conceitos como:

- Hooks (`useState`, `useEffect`)
- Requisições assíncronas (`async/await`, `.then/.catch`)
- Rotas dinâmicas com React Router
- Manipulação de dados no `localStorage`
- Consumo de API externa

## 🔧 Como rodar o projeto localmente

```bash
# Clone o repositório
git clone https://github.com/amandapadua/Prime-Flix.git

# Acesse a pasta do projeto
cd Prime-Flix

# Instale as dependências
npm install

# Rode o projeto
npm run dev
```

## 📌 Observação

Este é um projeto de estudo, feito com fins de aprendizado e portfólio. Fique à vontade para explorar o código e sugerir melhorias!

---

Desenvolvido por [Amanda de Pádua](https://github.com/amandapadua)
