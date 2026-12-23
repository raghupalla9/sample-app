import { useState } from 'react';
import { useNavigate } from "react-router-dom";

function Login({ handleLogin }) {
    const [userName, setUserName] = useState('')
    const [password, setPassword] = useState('')

    const navigate = useNavigate();

    function handleSubmit(e) {
        e.preventDefault();

        // Demo credentials
        if (userName === "admin" && password === "12345") {
            handleLogin(userName);
            navigate("/Dashboard");
        } else {
            alert("Invalid username or password");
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
            <button type="submit" className="btn login-button btn-primary">
                Login
            </button>
        </form>
    )
}

export default Login
