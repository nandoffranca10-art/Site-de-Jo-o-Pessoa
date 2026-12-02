import { useState } from 'react'
import { FaImage } from 'react-icons/fa'

// Props: src, alt, className.
// Estado: se a imagem não existir em /public/img, mostra um bloco de cor no lugar.
export default function ImageBox({ src, alt, className = '' }) {
  const [falhou, setFalhou] = useState(false)

  if (falhou) {
    return (
      <div className={`image-box image-box--vazia ${className}`} role="img" aria-label={alt}>
        <FaImage aria-hidden="true" />
        <span>Adicione a foto em public/img</span>
      </div>
    )
  }
  return <img className={`image-box ${className}`} src={src} alt={alt} onError={() => setFalhou(true)} />
}
