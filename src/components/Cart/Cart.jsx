import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import CartItem from '../CartItem/CartItem'
import './Cart.css'

const Cart = () => {
  const { cart, clearCart, getTotalPrice } = useCart()

  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <p>🛒 Tu pedido está vacío</p>
        <Link to="/" className="btn-back">Ver el menú</Link>
      </div>
    )
  }

  return (
    <div className="cart">
      <h2>Tu pedido</h2>
      <div className="cart-items">
        {cart.map((item) => (
          <CartItem key={item.id} {...item} />
        ))}
      </div>
      <div className="cart-footer">
        <p className="cart-total">Total: <strong>${getTotalPrice().toLocaleString('es-AR')}</strong></p>
        <div className="cart-actions">
          <button className="btn-clear" onClick={clearCart}>Vaciar carrito</button>
          <Link to="/checkout" className="btn-checkout">Finalizar compra</Link>
        </div>
      </div>
    </div>
  )
}

export default Cart
