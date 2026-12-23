import { Link } from 'react-router-dom'

function Products({ products }) {
  return (
    <section className="products mt-4">
      <h4>Products</h4>

      <div className="row g-3">
        {products.map((product) => (
          <div className="col-md-4" key={product.id}>
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title">{product.name}</h5>
                <p className="card-text">₹{product.price}</p>

                <Link
                  to={`/products/${product.id}`}
                  className="btn btn-primary"
                >
                  View details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Products