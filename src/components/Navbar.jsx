import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { FaBars, FaTimes } from 'react-icons/fa'
import { menu } from '../data/cidade.js'

export default function Navbar() {
  const [aberto, setAberto] = useState(false) // controle de estado do menu mobile

  return (
    <header className="navbar">
      <NavLink to="/" className="navbar__logo" onClick={() => setAberto(false)}>
        João Pessoa - PB
      </NavLink>
      <button className="navbar__toggle" onClick={() => setAberto(!aberto)}
        aria-label={aberto ? 'Fechar menu' : 'Abrir menu'} aria-expanded={aberto}>
        {aberto ? <FaTimes /> : <FaBars />}
      </button>
      <nav className={`navbar__links ${aberto ? 'navbar__links--aberto' : ''}`}>
        {menu.map((item) => (
          <NavLink key={item.caminho} to={item.caminho} end onClick={() => setAberto(false)}>
            {item.rotulo}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
