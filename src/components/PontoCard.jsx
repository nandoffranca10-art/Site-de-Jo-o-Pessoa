import { useState } from 'react'
import { FaChevronDown } from 'react-icons/fa'
import ImageBox from './ImageBox.jsx'

// Props: nome, local, imagem, resumo, detalhes
export default function PontoCard({ nome, local, imagem, resumo, detalhes }) {
  const [expandido, setExpandido] = useState(false) // cada card controla o próprio estado

  return (
    <article className="ponto-card">
      <ImageBox src={imagem} alt={nome} />
      <div className="ponto-card__texto">
        <p className="tag">{local}</p>
        <h3>{nome}</h3>
        <p>{resumo}</p>
        {expandido && <p className="ponto-card__detalhes">{detalhes}</p>}
        <button className="btn btn--leve" onClick={() => setExpandido(!expandido)} aria-expanded={expandido}>
          {expandido ? 'Mostrar menos' : 'Ler mais'}
          <FaChevronDown className={expandido ? 'girado' : ''} aria-hidden="true" />
        </button>
      </div>
    </article>
  )
}
