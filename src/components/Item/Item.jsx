import { Link } from 'react-router-dom'
import './Item.css'

const Item = ({ id, name, price, image, category }) => {
  return (
    <div className="item-card">
      <img src={image} alt={name} className="item-image" />
      <div className="item-info">
        <span className="item-category">{category}</span>
        <h3 className="item-name">{name}</h3>
        <p className="item-price">${(price ?? 0).toLocaleString('es-AR')}</p>
        <Link to={`/item/${id}`} className="item-detail-btn">Ver detalle</Link>
      </div>
    </div>
  )
}

export default Item
