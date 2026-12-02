// Props: titulo, subtitulo
export default function PageHeader({ titulo, subtitulo }) {
  return (
    <section className="page-header">
      <h1>{titulo}</h1>
      <p>{subtitulo}</p>
    </section>
  )
}
