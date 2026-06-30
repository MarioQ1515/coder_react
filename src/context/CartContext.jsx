import { createContext, useContext, useState } from 'react'

const CartContext = createContext()

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart debe usarse dentro de CartProvider')
  return context
}

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([])

  const addItem = (item, quantity) => {
    setCart((prev) => {
      const exists = prev.find((p) => p.id === item.id)
      if (exists) {
        return prev.map((p) => p.id === item.id ? { ...p, quantity: p.quantity + quantity } : p)
      }
      return [...prev, { ...item, quantity }]
    })
  }

  const removeItem = (id) => setCart((prev) => prev.filter((p) => p.id !== id))

  const clearCart = () => setCart([])

  const isInCart = (id) => cart.some((p) => p.id === id)

  const getTotalItems = () => cart.reduce((acc, p) => acc + p.quantity, 0)

  const getTotalPrice = () => cart.reduce((acc, p) => acc + p.price * p.quantity, 0)

  return (
    <CartContext.Provider value={{ cart, addItem, removeItem, clearCart, isInCart, getTotalItems, getTotalPrice }}>
      {children}
    </CartContext.Provider>
  )
}
