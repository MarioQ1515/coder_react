import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { doc, getDoc } from 'firebase/firestore'
import { db, firebaseReady } from '../../firebase/config'
import mockProducts from '../../data/mockProducts'
import ItemDetail from '../ItemDetail/ItemDetail'
import Loader from '../Loader/Loader'

const ItemDetailContainer = () => {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const { itemId } = useParams()

  useEffect(() => {
    let cancelled = false

    const useMock = () => {
      const found = mockProducts.find((p) => p.id === itemId) || null
      if (!cancelled) {
        setProduct(found)
        setLoading(false)
      }
    }

    // Si Firebase no tiene credenciales reales, usar mock directamente
    if (!firebaseReady) {
      useMock()
      return () => { cancelled = true }
    }

    setLoading(true)
    getDoc(doc(db, 'products', itemId))
      .then((snapshot) => {
        if (cancelled) return
        if (snapshot.exists()) {
          setProduct({ id: snapshot.id, ...snapshot.data() })
        } else {
          useMock()
        }
      })
      .catch(() => { useMock() })
      .finally(() => { if (!cancelled) setLoading(false) })

    return () => { cancelled = true }
  }, [itemId])

  if (loading) return <Loader />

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
