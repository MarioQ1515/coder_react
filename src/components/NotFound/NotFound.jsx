import { Link } from 'react-router-dom'
import './NotFound.css'

const NotFound = () => (
  <div className="not-found">
    <span className="not-found-icon">🍽️</span>
    <h2>404 — Página no encontrada</h2>
    <p>La página que buscás no existe o fue movida.</p>
    <Link to="/" className="not-found-link">Volver al menú</Link>
  </div>
)

export default NotFound
