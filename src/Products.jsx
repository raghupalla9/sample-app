import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from './CartProvider'

function Products({ products }) {
  const { addToCart } = useContext(CartContext)

  return (
    <section className="products mt-4">
      <h5>Products</h5>

      <div className="row g-3">
        {products.map((product) => (
          <div className="col-md-4" key={product.id}>
            <div className="card h-100">
              <div className="card-body">
                <img src={product.image} alt={product.name} className="card-img-top" />
                <h6 className="card-title">{product.name}</h6>
                <h3 className="card-text">₹{product.price}</h3>
                <p className="card-text">{product.description}</p>

                <Link
                  to={`/products/${product.id}`}
                  className="btn btn-primary mt-2"
                >
                  View details
                </Link>
                <button
                  type="button"
                  onClick={() => addToCart(product)}
                  className="btn btn-success mt-2 ms-2"
                >
                  Add to cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Products