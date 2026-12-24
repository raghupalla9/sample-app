import Products from './Products'

function Dashboard({ products }) {
  return (
    <div className="dashboard container-lg pt-4">
      <h3>Dashboard</h3>
      <Products products={products} />

      
    </div>
  )
}

export default Dashboard

