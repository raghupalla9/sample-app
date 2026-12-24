import { useContext } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CartContext } from './CartProvider'

function ProductDetails({ products }) {
  const { addToCart } = useContext(CartContext)
  const { productId } = useParams()
  const product = products.find(
    (item) => item.id === Number(productId)
  )

  if (!product) return <p className="m-4">Product not found</p>

  return (
    <div className="container mt-4">

      <div className="row">
        <div className="col-md-6">
          <h2>{product.name}</h2>
          <img src={product.image} alt={product.name} className="img-fluid" />
        </div>
        <div className="col-md-6">
          <p className="fs-4">Price: ₹{product.price}</p>
          <p className="card-text">{product.description}</p>
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="btn btn-success ms-2"
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails