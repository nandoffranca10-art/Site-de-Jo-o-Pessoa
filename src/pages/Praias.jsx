import { useState } from 'react'
import { praias, regioes } from '../data/praias.js'
import PageHeader from '../components/PageHeader.jsx'
import PraiaCard from '../components/PraiaCard.jsx'

export default function Praias() {
  const [regiao, setRegiao] = useState('Todas') // estado do filtro

  const lista = regiao === 'Todas' ? praias : praias.filter((p) => p.regiao === regiao)

  return (
    <div className="container">
      <PageHeader titulo="Praias" subtitulo="Das praias urbanas ao litoral sul, o mar da Paraíba tem opção para cada dia." />
      <h2 className="subtitulo-regiao">Praias de Jampa</h2>
      <p className="contagem">{lista.length} {lista.length === 1 ? 'praia' : 'praias'}</p>
      <div className="grade">
        {lista.map((p) => (
          <PraiaCard key={p.id} nome={p.nome} regiao={p.regiao} imagem={p.imagem} descricao={p.descricao} />
        ))}
      </div>
    </div>
  )
}
