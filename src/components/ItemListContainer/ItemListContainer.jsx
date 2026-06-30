import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { collection, getDocs, query, where } from 'firebase/firestore'
import { db, firebaseReady } from '../../firebase/config'
import mockProducts from '../../data/mockProducts'
import ItemList from '../ItemList/ItemList'
import Loader from '../Loader/Loader'
import './ItemListContainer.css'

const ItemListContainer = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const { categoryId } = useParams()

  useEffect(() => {
    let cancelled = false

    const useMock = () => {
      const filtered = categoryId
        ? mockProducts.filter((p) => p.category === categoryId)
        : mockProducts
      if (!cancelled) {
        setProducts(filtered)
        setLoading(false)
      }
    }

    // Si Firebase no tiene credenciales reales, usar mock directamente
    if (!firebaseReady) {
      useMock()
      return () => { cancelled = true }
    }

    setLoading(true)
    setError(false)
    const productsRef = collection(db, 'products')
    const q = categoryId
      ? query(productsRef, where('category', '==', categoryId))
      : productsRef

    getDocs(q)
      .then((snapshot) => {
        if (cancelled) return
        if (snapshot.empty) {
          useMock()
        } else {
          const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
          setProducts(data)
        }
      })
      .catch(() => { useMock() })
      .finally(() => { if (!cancelled) setLoading(false) })

    return () => { cancelled = true }
  }, [categoryId])

  return (
    <div className="item-list-container">
      <h2 className="section-title">
        {categoryId ? `🍴 ${categoryId.charAt(0).toUpperCase() + categoryId.slice(1)}` : '🍽️ Nuestro menú'}
      </h2>
      {loading ? (
        <Loader />
      ) : error ? (
        <p className="empty-msg">⚠️ No se pudieron cargar los productos. Verificá tu conexión.</p>
      ) : products.length === 0 ? (
        <p className="empty-msg">No hay platos en esta categoría.</p>
      ) : (
        <ItemList products={products} />
      )}
    </div>
  )
}

export default ItemListContainer
