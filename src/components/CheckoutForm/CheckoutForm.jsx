import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../../firebase/config'
import { useCart } from '../../context/CartContext'
import './CheckoutForm.css'

const initialForm = { name: '', phone: '', email: '', emailConfirm: '' }

const CheckoutForm = () => {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [orderId, setOrderId] = useState(() => sessionStorage.getItem('lastOrderId') || null)
  const [firebaseError, setFirebaseError] = useState('')
  const { cart, getTotalPrice, clearCart } = useCart()
  const navigate = useNavigate()

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'El nombre es obligatorio'
    if (!form.phone.trim()) e.phone = 'El teléfono es obligatorio'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Email inválido'
    if (form.email !== form.emailConfirm) e.emailConfirm = 'Los emails no coinciden'
    return e
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setLoading(true)
    setFirebaseError('')
    try {
      const order = {
        buyer: { name: form.name, phone: form.phone, email: form.email },
        items: cart.map(({ id, name, price, quantity }) => ({ id, name, price, quantity })),
        total: getTotalPrice(),
        date: serverTimestamp(),
      }
      const docRef = await addDoc(collection(db, 'orders'), order)
      sessionStorage.setItem('lastOrderId', docRef.id)
      setOrderId(docRef.id)
      clearCart()
    } catch (err) {
      console.error(err)
      setFirebaseError('Hubo un problema al procesar tu pedido. Intentá de nuevo.')
    } finally {
      setLoading(false)
    }
  }

  if (orderId) {
    return (
      <div className="order-success">
        <div className="order-success-icon">🍽️</div>
        <h2>¡Pedido confirmado!</h2>
        <p>Tu número de orden es:</p>
        <code className="order-id">{orderId}</code>
        <p className="order-note">Guardá este ID para hacer seguimiento de tu pedido. ¡En breve te contactamos!</p>
        <button onClick={() => { sessionStorage.removeItem('lastOrderId'); navigate('/') }} className="btn-home">Volver al inicio</button>
      </div>
    )
  }

  if (cart.length === 0) {
    return (
      <div className="checkout-empty">
        <p>No hay items en tu pedido.</p>
        <button onClick={() => navigate('/')}>Ver el menú</button>
      </div>
    )
  }

  return (
    <div className="checkout">
      <h2>Confirmar pedido</h2>
      <div className="checkout-summary">
        <h3>Detalle del pedido</h3>
        {cart.map((item) => (
          <div key={item.id} className="checkout-summary-item">
            <span>{item.name} x{item.quantity}</span>
            <span>${(item.price * item.quantity).toLocaleString('es-AR')}</span>
          </div>
        ))}
        <div className="checkout-total">
          <strong>Total: ${getTotalPrice().toLocaleString('es-AR')}</strong>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="checkout-form">
        <h3>Datos del comprador</h3>

        <div className="form-group">
          <label>Nombre completo</label>
          <input name="name" value={form.name} onChange={handleChange} placeholder="Juan Pérez" />
          {errors.name && <span className="form-error">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label>Teléfono</label>
          <input name="phone" value={form.phone} onChange={handleChange} placeholder="+54 11 1234 5678" />
          {errors.phone && <span className="form-error">{errors.phone}</span>}
        </div>

        <div className="form-group">
          <label>Email</label>
          <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="correo@ejemplo.com" />
          {errors.email && <span className="form-error">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label>Confirmar email</label>
          <input name="emailConfirm" type="email" value={form.emailConfirm} onChange={handleChange} placeholder="correo@ejemplo.com" />
          {errors.emailConfirm && <span className="form-error">{errors.emailConfirm}</span>}
        </div>

        {firebaseError && <p className="form-error firebase-error">{firebaseError}</p>}
        <button type="submit" className="btn-submit" disabled={loading}>
          {loading ? 'Procesando...' : 'Confirmar pedido'}
        </button>
      </form>
    </div>
  )
}

export default CheckoutForm
