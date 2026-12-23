function Header({ onLogout, userName }) {
  return (
    <header className="app-header d-flex justify-content-between align-items-center p-3 bg-body-secondary">
      <h5> Hello, {userName}!</h5>
      <button onClick={onLogout} className="btn logout-button btn-outline-danger">
        Logout
      </button>
    </header>
  )
}

export default Header