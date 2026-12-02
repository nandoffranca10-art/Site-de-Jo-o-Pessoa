import { FaMapMarkerAlt } from 'react-icons/fa'
import ImageBox from './ImageBox.jsx'

// Props: nome, regiao, imagem, descricao
export default function PraiaCard({ nome, regiao, imagem, descricao }) {
  return (
    <article className="praia-card">
      <ImageBox src={imagem} alt={`Praia de ${nome}`} />
      <div className="praia-card__texto">
        <h3>{nome}</h3>
        <p className="tag"><FaMapMarkerAlt aria-hidden="true" /> {regiao}</p>
        <p>{descricao}</p>
      </div>
    </article>
  )
}
