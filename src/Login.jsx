import "./Login.css";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleClick = (path) => {
    navigate(path);
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <h2>LOGIN</h2>

        <form>
          <input
            type="tel"
            placeholder="Mobile"
            required
          />

          <input
            type="password"
            placeholder="Password"
            required
          />

          <button type="submit" className="login-btn">
            Log In
          </button>
        </form>

        <p className="signup-text">
          Don't have an account?{" "}
          <span
            onClick={() => handleClick("/sign")}
          >
            Signup
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;