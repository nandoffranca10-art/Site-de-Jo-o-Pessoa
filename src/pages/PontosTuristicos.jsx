import { pontos } from '../data/pontos.js'
import PageHeader from '../components/PageHeader.jsx'
import PontoCard from '../components/PontoCard.jsx'

export default function PontosTuristicos() {
  return (
    <div className="container">
      <PageHeader titulo="Pontos turísticos urbanos" subtitulo="Três lugares para conhecer a arquitetura, a história e o cotidiano da cidade." />
      <div className="lista-pontos">
        {pontos.map((p) => (
          <PontoCard key={p.id} nome={p.nome} local={p.local} imagem={p.imagem} resumo={p.resumo} detalhes={p.detalhes} />
        ))}
      </div>
    </div>
  )
}
