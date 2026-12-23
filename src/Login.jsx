import { useState, useContext } from 'react';
import { AuthContext } from "./AuthContext";

function Login({ handleLogin }) {
    const [userName, setUserName] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const { login } = useContext(AuthContext);

    function handleSubmit(e) {
        e.preventDefault();

        if (login(userName, password)) {
            handleLogin(userName);
        } else {
            setError('Invalid username or password');
        }
    }


    return (
        <form onSubmit={handleSubmit} className="align-content-center d-flex flex-column gap-3 justify-content-center login m-auto w-25">
            <h3>Login</h3>
            <input
        type="text"
        className="form-control"
        placeholder="Username"
        value={userName}
        onChange={(event) => setUserName(event.target.value)}
      />   
      <input
        type="password"
        className="form-control"
        placeholder="Password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />
            {error && <div className="alert alert-danger mb-0" role="alert">{error}</div>}
            <button type="submit" className="btn login-button btn-primary">
                Login
            </button>
        </form>
    )
}

export default Login
