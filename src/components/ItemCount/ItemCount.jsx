import { useState } from 'react'
import './ItemCount.css'

const ItemCount = ({ stock = 0, onAdd }) => {
  const [count, setCount] = useState(1)

  const decrement = () => setCount((prev) => Math.max(1, prev - 1))
  const increment = () => setCount((prev) => Math.min(stock, prev + 1))

  if (stock <= 0) return <p className="no-stock">Sin stock disponible</p>

  return (
    <div className="item-count">
      <div className="item-count-controls">
        <button type="button" onClick={decrement} disabled={count <= 1}>−</button>
        <span>{count}</span>
        <button type="button" onClick={increment} disabled={count >= stock}>+</button>
      </div>
      <button type="button" className="btn-add" onClick={() => onAdd(count)}>
        Agregar al pedido
      </button>
    </div>
  )
}

export default ItemCount
