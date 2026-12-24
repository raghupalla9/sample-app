import { useContext } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { CartContext } from './CartProvider'

function Header({ onLogout, userName }) {
  const { cartCount } = useContext(CartContext)
  const navigate = useNavigate()
  const location = useLocation()
  const showBack = location.pathname !== '/Dashboard'

function handleBack() {
  if (location.key === 'default') {
    navigate('/Dashboard') // page was opened directly, so there is no previous page
  } else {
    navigate(-1)
  }
}

  return (
    <header className="app-header d-flex justify-content-between align-items-center p-3 bg-body-secondary">
     <div className="d-flex align-items-center gap-2">
  {showBack && (
    <button
      type="button"
      onClick={handleBack}
      className="btn btn-outline-secondary"
      aria-label="Go back"
    >
      ←
    </button>
  )}
  <h5 className="mb-0">Hello, {userName}!</h5>
</div>
      <div className="d-flex align-items-center gap-2">
        <Link to="/cart" className="btn btn-outline-primary cart-link">
          Cart <span className="badge text-bg-primary">{cartCount}</span>
        </Link>
        <button onClick={onLogout} className="btn logout-button btn-outline-danger">
          Logout
        </button>
      </div>
    </header>
  )
}

export default Header