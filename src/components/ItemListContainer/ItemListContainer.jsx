import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { collection, getDocs, query, where } from 'firebase/firestore'
import { db } from '../../firebase/config'
import ItemList from '../ItemList/ItemList'
import Loader from '../Loader/Loader'
import './ItemListContainer.css'

const ItemListContainer = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const { categoryId } = useParams()

  useEffect(() => {
    setLoading(true)
    setError(false)
    const productsRef = collection(db, 'products')
    const q = categoryId
      ? query(productsRef, where('category', '==', categoryId))
      : productsRef

    getDocs(q)
      .then((snapshot) => {
        const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
        setProducts(data)
      })
      .catch((err) => {
        console.error(err)
        setError(true)
      })
      .finally(() => setLoading(false))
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
