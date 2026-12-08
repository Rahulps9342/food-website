import { useNavigate } from "react-router-dom";

function Footer() {
  const navigate = useNavigate();

  const handleClick = (path) => {
    navigate(path);
  };
  return (
    <div>
      <hr className="footer-line" />

      <footer className="footer" id="contact">
        <div className="footer-container">
          <div className="footer-about">
            <h2>🍔 Foodies</h2>
            <p>
              Delicious food, fresh ingredients, and amazing taste. Enjoy your
              favourite meals with Foodies!
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <p href onClick={() => handleClick("/")}>Home</p>
            <p onClick={() => handleClick("/about")}>About</p>
            <p onClick={() => handleClick("/Reservations")}>Reservations</p>
            <p onClick={() => handleClick("/Blogs")}>Blogs</p>
            <p onClick={() => handleClick("/contact")}>Contact</p>
          </div>

          <div className="footer-contact">
            <h3>Contact Us</h3>
            <p>📍 Coimbatore, Tamil Nadu</p>
            <p>📞 +91 98765 43210</p>
            <p>✉️ foodies@gmail.com</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Foodies. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Footer;
