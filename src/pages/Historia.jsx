import { Link } from "react-router-dom";
import { ArrowLeft, BookOpen } from "lucide-react";
import { historyTimeline, historyHighlights } from "../data/VerHistoria";

export function Historia() {
  return (
    <section className="page-section history-page">
      <div className="history-header">
        <span className="history-kicker">
          <BookOpen size={16} /> Memória e Formação da Capital
        </span>
        <h1>História de João Pessoa</h1>
        <p className="history-lead">
          Da fundação às margens do Rio Sanhauá em 1585 à expansão pela orla e
          pela Ponta do Seixas, conheça os principais períodos que moldaram a
          identidade histórica, cultural e urbana de João Pessoa.
        </p>
      </div>

      <div className="history-highlights-box">
        <h2>Marcos em destaque</h2>
        <ul className="history-highlights-list">
          {historyHighlights.map((fact, index) => (
            <li key={index}>{fact}</li>
          ))}
        </ul>
      </div>

      <div className="history-timeline">
        {historyTimeline.map((item) => (
          <article key={item.id} className="history-item">
            <span className="history-period">{item.period}</span>
            <h2>{item.title}</h2>
            <p className="history-summary">{item.summary}</p>

            {item.details?.length > 0 && (
              <ul className="history-details">
                {item.details.map((detail, idx) => (
                  <li key={idx}>{detail}</li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>

      <div className="history-actions">
        <Link to="/" className="btn-back">
        <ArrowLeft size={16} /> Voltar ao início
        </Link>
      </div>
    </section>
  );
}