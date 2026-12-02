// Props: opcoes (lista), ativa (texto), aoMudar (função)
export default function FiltroRegiao({ opcoes, ativa, aoMudar }) {
  return (
    <div className="filtro" role="group" aria-label="Filtrar praias por região">
      {opcoes.map((opcao) => (
        <button key={opcao} className={`filtro__item ${opcao === ativa ? 'filtro__item--ativo' : ''}`}
          onClick={() => aoMudar(opcao)} aria-pressed={opcao === ativa}>
          {opcao}
        </button>
      ))}
    </div>
  )
}
