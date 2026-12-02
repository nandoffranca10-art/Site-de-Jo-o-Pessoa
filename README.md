# João Pessoa — site turístico (React + Vite)

## Como rodar
```
npm install
npm run dev
```

## Conceitos aplicados
- **Estrutura do Vite**: index.html, vite.config.js, src/main.jsx, package.json.
- **SPA**: react-router-dom troca as páginas sem recarregar (App.jsx).
- **Componentes**: Navbar, Footer, PageHeader, ImageBox, PraiaCard, PontoCard, FiltroRegiao.
- **Props**: ex.: `<PraiaCard nome regiao imagem descricao />`.
- **Bibliotecas**: react-router-dom e react-icons.
- **Estado (useState)**: filtro de praias, menu mobile, "ler mais" dos pontos, fallback de imagem.
- **Dados separados**: src/data/*.js (HTML em JSX e CSS em index.css).

Imagens: ilustrações em public/img (substitua por fotos reais mantendo os nomes; veja LEIA-ME.txt).
