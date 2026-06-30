import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import ItemCount from '../ItemCount/ItemCount'
import './ItemDetail.css'

const ItemDetail = ({ id, name, price, image, description, stock, category }) => {
  const { addItem, isInCart } = useCart()

  const handleAdd = (quantity) => {
    addItem({ id, name, price, image, category }, quantity)
  }

  return (
    <div className="item-detail">
      <img src={image} alt={name} className="item-detail-image" />
      <div className="item-detail-info">
        <span className="item-detail-category">{category}</span>
        <h1 className="item-detail-name">{name}</h1>
        <p className="item-detail-description">{description}</p>
        <p className="item-detail-price">${(price ?? 0).toLocaleString('es-AR')}</p>
        <p className="item-detail-stock">Disponibles: {stock} unidades</p>

        {isInCart(id) ? (
          <div className="item-added-msg">
            <p>✅ Agregado a tu pedido</p>
            <Link to="/cart" className="btn-go-cart">Ver pedido</Link>
          </div>
        ) : (
          <ItemCount stock={stock} onAdd={handleAdd} />
        )}
      </div>
    </div>
  )
}

export default ItemDetail
