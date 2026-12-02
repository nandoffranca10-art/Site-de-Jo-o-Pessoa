import { Link } from 'react-router-dom'
import { cidade, miniGuia } from '../data/cidade.js'
import ImageBox from '../components/ImageBox.jsx'

export default function Home() {
  return (
    <>
      <section className="hero">
          <ImageBox className="hero__imagem" src={cidade.imagem} alt={cidade.nome} />
      </section>

      <section className="container sobre">
        <div>
          <p>
            <strong>Bem-vindo a João Pessoa!</strong> Prepare-se para conhecer uma
            capital acolhedora, tranquila e cheia de luz logo na ponta mais
            oriental do continente.
          </p>

          {cidade.descricao.map((paragrafo, i) => (
            <p key={i}>{paragrafo}</p>
          ))}

          <p>
            Seja caminhando pela orla de águas mornas, explorando o patrimônio
            histórico ou aproveitando a culinária típica paraibana, cada canto da
            cidade convida a viver dias leves e memoráveis.
          </p>

          <div className="acoes">
            <Link to="/historia" className="btn">Ver história</Link>
          </div>
        </div>

        <aside className="destaques">
          {miniGuia.map((item) => (
            <div key={item.titulo}>
              <strong>{item.titulo}</strong>
              <p style={{ marginTop: '0.35rem', fontSize: '0.95rem' }}>
                {item.descricao}
              </p>
            </div>
          ))}
        </aside>
      </section>
    </>
  )
}