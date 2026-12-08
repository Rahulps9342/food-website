import "./Home.css";
import { useNavigate } from "react-router-dom";

import food from "./assets/a-plate-of-food-with-noodles-and-meat-on-it-ai-generated-photo.jpg";
import ice from "./assets/Chocolate-Ice-Cream-in-a-Dish-Square.jpg";
import pizza from "./assets/wp3495558.jpg";
import friedChicken from "./assets/fried.jpg";
import wraps from "./assets/Wraps.jpg";
import desserts from "./assets/pas.jpg";
import res from "./assets/8146f6bbbd1ed89251f63f8198dd6715.jpg";
import burger from "./assets/burger.jpg";
import pas from "./assets/pas.jpg";
function Home() {
  const navigate = useNavigate();

  const handleClick = (path) => {
    navigate(path);
  };
  return (
    <div>
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="small-title">FOOD</p>
          <p className="india">✪ #1 Rated Fast Food Restaurant in India</p>
          <h1>
            Delicious
            <br />
            Fast Food
            <br />
            <span>for Every Moment</span>
          </h1>
          <p className="description">
            Experience bold flavors crafted from premium ingredients. From
            crispy burgers to gourmet pizzas - every bite is an adventure worth
            savoring.
          </p>
          <div className="hero-buttons">
            <button className="red-btn">
              Explore Menu →
            </button>

            <button
              className="white-btn"
              onClick={() => handleClick("/reservations")}
            >
              Book a Table
            </button>
          </div>
        
          <div className="statistics">
            <div>
              <h3>1000+</h3>
              <p>Happy Customers</p>
            </div>

            <div>
              <h3>120+</h3>
              <p>Menu Items</p>
            </div>

            <div>
              <h3>20+</h3>
              <p>Expert Chefs</p>
            </div>

            <div>
              <h3>15</h3>
              <p>Years Experience</p>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <img src={food} alt="Delicious food" />
        </div>
      </section>

      <hr className="footer-line" />

      <section className="category-section">
        <p className="small-title">What We Offer</p>

        <h1>
          Browse by <span style={{ color: "red" }}>Category</span>
        </h1>

        <p className="des">
          From sizzling burgers to exotic world cuisines - find your
          <br />
          favourite in our menu
        </p>

        <div className="category-container">
          <div className="category-card active">
            <img src={pizza} alt="Pizza" />
            <h3>Pizza</h3>
          </div>

          <div className="category-card">
            <img src={friedChicken} alt="Fried Chicken" />
            <h3>Fried Chicken</h3>
          </div>

          <div className="category-card">
            <img src={wraps} alt="Wraps" />
            <h3>Wraps</h3>
          </div>

          <div className="category-card">
            <img src={desserts} alt="Desserts" />
            <h3>Desserts</h3>
          </div>
        </div>
      </section>

      <section className="smain" id="about">
        <div className="story-image">
          <img src={res} alt="Our restaurant" />
        </div>

        <div className="story-content">
          <p>Our Story</p>

          <h1>
            We Invite You to Visit
            <br />
            Our <span className="red-text">Food Restaurant</span>
          </h1>

          <div className="tmain">
            <p>
              Founded in 2012, Foodies began as a small corner restaurant with a
              big dream - to serve food that brings people together.
            </p>
          </div>

          <div className="tmain">
            <h3>🍃 100% Fresh Ingredients</h3>
            <p>
              We source locally and sustainably. Every ingredient is hand-picked
              daily for maximum freshness.
            </p>
          </div>

          <div className="tmain">
            <h3>🏅 Award-Winning Recipes</h3>
            <p>Our signature recipes bring delicious flavours to every meal.</p>
          </div>

          <div className="tmain">
            <h3>💨 Lightning-Fast Delivery</h3>
            <p>Order online and get hot, fresh food delivered to your door.</p>
          </div>
        </div>
      </section>

      <section className="menu-section" id="menu">
        <p className="small-title">WHAT'S COOKING</p>

        <h1>
          Our Delicious <span>Menu</span>
        </h1>

        <div className="sky">
          <a href="#menu-items" className="active">
            All
          </a>
          <a href="#burgers">Burgers</a>
          <a href="#pizza">Pizza</a>
          <a href="#chicken">Chicken</a>
          <a href="#wraps">Wraps</a>
          <a href="#desserts">Desserts</a>
          <a href="#pasta">Pasta</a>
        </div>

        <div className="menu-container" id="menu-items">
          <div className="food-card" id="burgers">
            <div className="food-image">
              <img src={burger} alt="Classic smash burger" />
            </div>

            <div className="food-content">
              <p className="category">BURGERS</p>
              <h2>Classic Smash Burger</h2>
              <p className="des">
                Double smashed patty, cheddar, caramelized onions, pickles and
                special sauce.
              </p>

              <div className="bottom">
                <span className="price">₹140</span>
              </div>
            </div>
          </div>

          <div className="food-card" id="pizza">
            <div className="food-image">
              <img src={pizza} alt="Margherita pizza" />
            </div>

            <div className="food-content">
              <p className="category">PIZZA</p>
              <h2>Margherita Royale</h2>
              <p className="des">
                Tomatoes, mozzarella, fresh basil and truffle oil on sourdough.
              </p>

              <div className="bottom">
                <span className="price">₹190</span>
              </div>
            </div>
          </div>

          <div className="food-card" id="chicken">
            <div className="food-image">
              <img src={friedChicken} alt="Nashville hot chicken" />
            </div>

            <div className="food-content">
              <p className="category">CHICKEN</p>
              <h2>Nashville Hot Chicken</h2>
              <p className="des">
                Crispy fried chicken with spicy Nashville seasoning and honey
                drizzle.
              </p>

              <div className="bottom">
                <span className="price">₹120</span>
              </div>
            </div>
          </div>

          <div className="food-card" id="wraps">
            <div className="food-image">
              <img src={wraps} alt="Loaded fajita wrap" />
            </div>

            <div className="food-content">
              <p className="category">WRAPS</p>
              <h2>Loaded Fajita Wrap</h2>
              <p className="des">
                Grilled chicken, fresh vegetables, cheese and special sauce.
              </p>

              <div className="bottom">
                <span className="price">₹140</span>
              </div>
            </div>
          </div>

          <div className="food-card" id="desserts">
            <div className="food-image">
              <img src={ice} alt="Chocolate lava cake" />
            </div>

            <div className="food-content">
              <p className="category">DESSERTS</p>
              <h2>Nutella Lava Cake</h2>
              <p className="des">
                Rich chocolate cake with a warm Nutella-filled centre.
              </p>

              <div className="bottom">
                <span className="price">₹140</span>
              </div>
            </div>
          </div>

          <div className="food-card" id="pasta">
            <div className="food-image">
              <img src={pas} alt="Truffle mushroom pasta" />
            </div>

            <div className="food-content">
              <p className="category">PASTA</p>
              <h2>Truffle Mushroom Pasta</h2>
              <p className="des">
                Creamy mushroom pasta with herbs and truffle flavour.
              </p>

              <div className="bottom">
                <span className="price">₹140</span>
              </div>
            </div>
          </div>
        </div>

        <div className="we">
          <button type="button">Previous ↩</button>
          <button type="button">Next →</button>
        </div>
      </section>

      <section className="showcase-section">
        <div className="show-case">
          <p className="small-title">Food Showcase</p>

          <h1>
            Let's See Our <span>Fast Food</span>
          </h1>
        </div>

        <div className="image-grid">
          <img src={burger} alt="Burger" />
          <img src={wraps} alt="Wrap" />
          <img src={friedChicken} alt="Fried chicken" />
          <img src={pizza} alt="Pizza" />
          <img src={pas} alt="Pasta" />
          <img src={ice} alt="Ice cream" />
        </div>
      </section>
    </div>
  );
}

export default Home;
