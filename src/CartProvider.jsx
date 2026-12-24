import { createContext, useState } from 'react'

export const CartContext = createContext()

function CartProvider({ children }) {
  // cart items: the product plus a quantity
  const [cart, setCart] = useState([])
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  function addToCart(product) {
    setCart((items) => {
      const alreadyInCart = items.some((item) => item.id === product.id)
      if (!alreadyInCart) return [...items, { ...product, quantity: 1 }]

      return items.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      )
    })
  }

  function removeFromCart(productId) {
    setCart((items) => items.filter((item) => item.id !== productId))
  }

  function clearCart() {
    setCart([])
  }

  return (
    <CartContext.Provider
      value={{ cart, cartCount, addToCart, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  )
}

export default CartProvider
