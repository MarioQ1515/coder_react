import { useCart } from '../../context/CartContext'
import './CartItem.css'

const CartItem = ({ id, name, price, image, quantity }) => {
  const { removeItem } = useCart()

  return (
    <div className="cart-item">
      <img src={image} alt={name} className="cart-item-image" />
      <div className="cart-item-info">
        <h4>{name}</h4>
        <p>Cantidad: {quantity}</p>
        <p>Subtotal: <strong>${(price * quantity).toLocaleString('es-AR')}</strong></p>
      </div>
      <button className="cart-item-remove" onClick={() => removeItem(id)}>✕</button>
    </div>
  )
}

export default CartItem
