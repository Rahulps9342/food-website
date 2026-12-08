import "./Sign.css";
import { useNavigate } from "react-router-dom";

function Sign() {
  const navigate = useNavigate();

  const handleClick = (path) => {
    navigate(path);
  };
  return (
    <div className="signup-page">
      <div className="signup-box">
        <h2>SIGN UP</h2>

        <form>

          <input
            type="tel"
            placeholder="Mobile"
          />

          <input
            type="password"
            placeholder="password"
          />

          <input
            type="password"
            placeholder="Confirm your password"
          />

          <button type="submit">Sign Up</button>

           <p className="signup-text">
          Don't have an account?{" "}
          <span
            onClick={() => handleClick("/login")}
          >
            Login
          </span>
        </p>
        </form>
      </div>
    </div>
  );
}

export default Sign;