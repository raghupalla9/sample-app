import { useState, useEffect, useContext } from 'react'
import './App.css'
import Header from './Header'
import Dashboard from './Dashboard'
import Login from './Login'
import { Navigate, Route, Routes } from 'react-router-dom'
import ProductDetails from './ProductDetails'
import Cart from './Cart'
import { CartContext } from './CartProvider'

function App() {
  // Restore the login after a page reload
  const [userName, setUserName] = useState(() => localStorage.getItem('userName') ?? '')
  const isLoggedIn = userName !== ''

  // products list
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const { clearCart } = useContext(CartContext)

  useEffect(() => {
    if (!isLoggedIn) return

    async function loadProducts() {
      try {
        const response = await fetch('https://dummyjson.com/products')
        if (!response.ok) throw new Error('Request failed')
        const data = await response.json()

        // The API returns { products: [...] } and calls the name "title"
        setProducts(data.products.map((item) => ({
          id: item.id,
          name: item.title,
          price: item.price,
          description: item.description,
          image: item.thumbnail,
        })))
        setError('')
      } catch {
        setError('Could not load products')
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [isLoggedIn])

  function handleLogout() {
    localStorage.removeItem('userName')
    setUserName('')
    setLoading(true)
    setError('')
    clearCart()
  }

  function handleLogin(name) {
    localStorage.setItem('userName', name)
    setUserName(name)
  }

  if (!isLoggedIn) {
    return (
      <Routes>
        <Route path="/Login" element={<Login handleLogin={handleLogin} />} />
        <Route path="*" element={<Navigate to="/Login" replace />} />
      </Routes>
    )
  }

  return (
    <>
      <Header onLogout={handleLogout} userName={userName} />

      {loading ? (
        <p className="m-4">Loading products...</p>
      ) : error ? (
        <div className="alert alert-danger m-4">{error}</div>
      ) : (
        <Routes>
          <Route path="/" element={<Navigate to="/Dashboard" replace />} />
          <Route path="/Login" element={<Navigate to="/Dashboard" replace />} />

          <Route
            path="/Dashboard"
            element={<Dashboard products={products} />}
          />

          <Route
            path="/products/:productId"
            element={<ProductDetails products={products} />}
          />

          <Route
            path="/cart"
            element={<Cart />}
          />

          <Route path="*" element={<Navigate to="/Dashboard" replace />} />
        </Routes>
      )}
    </>
  )
}

export default App
