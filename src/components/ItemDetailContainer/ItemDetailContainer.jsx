import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../../firebase/config'
import ItemDetail from '../ItemDetail/ItemDetail'
import Loader from '../Loader/Loader'

const ItemDetailContainer = () => {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const { itemId } = useParams()

  useEffect(() => {
    setLoading(true)
    setError(false)
    getDoc(doc(db, 'products', itemId))
      .then((snapshot) => {
        if (snapshot.exists()) {
          setProduct({ id: snapshot.id, ...snapshot.data() })
        } else {
          setProduct(null)
        }
      })
      .catch((err) => {
        console.error(err)
        setError(true)
      })
      .finally(() => setLoading(false))
  }, [itemId])

  if (loading) return <Loader />

  if (error) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem' }}>
        <p>⚠️ No se pudo cargar el producto. Verificá tu conexión.</p>
        <Link to="/">Volver al menú</Link>
      </div>
    )
  }

  if (!product) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem' }}>
        <p>Plato no encontrado.</p>
        <Link to="/">Volver al menú</Link>
      </div>
    )
  }

  return <ItemDetail {...product} />
}

export default ItemDetailContainer
