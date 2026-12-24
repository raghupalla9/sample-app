import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from './CartProvider'

function Cart() {
  const { cart, removeFromCart } = useContext(CartContext)

  if (cart.length === 0) {
    return (
      <div className="container mt-4">
        <h3>Cart</h3>
        <p>Your cart is empty.</p>
        <Link to="/Dashboard" className="btn btn-primary">
          View products
        </Link>
      </div>
    )
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <div className="container mt-4">
      <h3>Cart</h3>

      <ul className="list-group">
        {cart.map((item) => (
          <li className="list-group-item d-flex align-items-center gap-3" key={item.id}>
            <img src={item.image} alt={item.name} width="60" height="60" />
            <div className="flex-grow-1">
              <h6 className="mb-1">{item.name}</h6>
              <span>₹{item.price} × {item.quantity}</span>
            </div>
            <strong>₹{(item.price * item.quantity).toFixed(2)}</strong>
            <button
              type="button"
              onClick={() => removeFromCart(item.id)}
              className="btn btn-outline-danger btn-sm"
              aria-label={`Remove ${item.name}`}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <h5 className="cart-total text-end mt-3">Total: ₹{total.toFixed(2)}</h5>
    </div>
  )
}

export default Cart
