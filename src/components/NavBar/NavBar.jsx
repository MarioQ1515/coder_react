import { Link, NavLink } from 'react-router-dom'
import CartWidget from '../CartWidget/CartWidget'
import './NavBar.css'

const NavBar = () => {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">🍕 La Mesa Caliente</Link>
      <ul className="navbar-links">
        <li><NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>Todo el menú</NavLink></li>
        <li><NavLink to="/category/pizzas" className={({ isActive }) => isActive ? 'active' : ''}>Pizzas</NavLink></li>
        <li><NavLink to="/category/hamburguesas" className={({ isActive }) => isActive ? 'active' : ''}>Hamburguesas</NavLink></li>
        <li><NavLink to="/category/sushi" className={({ isActive }) => isActive ? 'active' : ''}>Sushi</NavLink></li>
        <li><NavLink to="/category/postres" className={({ isActive }) => isActive ? 'active' : ''}>Postres</NavLink></li>
      </ul>
      <CartWidget />
    </nav>
  )
}

export default NavBar
