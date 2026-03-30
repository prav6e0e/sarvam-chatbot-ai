import React from "react";
import { Link } from "react-router";

function Login() {
  return (
    <Link to="/">
        <form>
            <input type="text" placeholder="Username"/>
            <input type="password" placeholder="Password"/><br></br>
                    <button>Login</button>

        </form>
                <Link to="/register">
        <button>Go to Register</button><br></br>
        </Link>

      </Link>
      
  );
}

export default Login;