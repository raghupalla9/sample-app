import { useState } from 'react'
import './App.css'
import Header from './Header'
import Dashboard from './Dashboard'
import Login from './Login'
import { Navigate, Route, Routes } from 'react-router-dom'
import ProductDetails from './ProductDetails'

function App() {
  // Restore the login after a page reload
  const [userName, setUserName] = useState(() => sessionStorage.getItem('userName') ?? '')
  const isLoggedIn = userName !== ''


  function handleLogout() {
    sessionStorage.removeItem('userName')
    setUserName('')
  }

  function handleLogin(name) {
    sessionStorage.setItem('userName', name)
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

  const productList = [
    {
      id : 1,
      name : "Product 1",
      price : 100
    },
    {
      id : 2,
      name : "Product 2",
      price : 200       
    }
    ,
    {
      id : 3,
      name : "Product 3",
      price : 300       
    }
  ]


  return (
    <>
      <Header onLogout={handleLogout} userName={userName} />
    <Routes>
      <Route path="/" element={<Navigate to="/Dashboard" replace />} />
      <Route path="/Login" element={<Navigate to="/Dashboard" replace />} />

      <Route
        path="/Dashboard"
        element={<Dashboard products={productList} />}
      />

      <Route
        path="/products/:productId"
        element={<ProductDetails products={productList} />}
      />
    </Routes>
    </>
  )
}

export default App
