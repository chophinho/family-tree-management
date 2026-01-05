import { useState } from "react";
import "./login.css";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../../Redux/apiCall";
import { useDispatch } from "react-redux";
import "react-toastify/dist/ReactToastify.css";
const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const newUser = {
      username: username,
      password: password,
    };
    try {
      await loginUser(newUser, dispatch, navigate);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  return (
    <section className="login-container">
      <div className="login-title">Log in</div>
      <form onSubmit={handleLogin}>
        <label>USERNAME</label>
        <input
          type="text"
          placeholder="Enter your username"
          onChange={(e) => setUsername(e.target.value)}
        />
        <label>PASSWORD</label>
        <input
          type="password"
          placeholder="Enter your password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Continue</button>
      </form>

      <div className="login-register">Don't have an account yet?</div>
      <Link className="login-register-link" to="/register">
        Register one for free
      </Link>
      <Link to="/">Quên mật khẩu</Link>
    </section>
  );
};

export default Login;
