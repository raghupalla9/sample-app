import { Link, useParams } from 'react-router-dom'

function ProductDetails({ products }) {
  const { productId } = useParams()
  const product = products.find(
    (item) => item.id === Number(productId)
  )
 return (
    <div className="container mt-4">
      <div className="card">
        <div className="card-body">
          <h2>{product.name}</h2>
          <p className="fs-4">Price: ₹{product.price}</p>

          <Link to="/" className="btn btn-secondary">
            Back to products
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails