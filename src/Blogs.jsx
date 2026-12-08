import "./Blogs.css";

import wraps from "./assets/wraps.jpg";
import pas from "./assets/pas.jpg";
import fri from "./assets/fried.jpg";
import bur from "./assets/burger.jpg";
import chi from "./assets/chic.jpg";
import ice from "./assets/Chocolate-Ice-Cream-in-a-Dish-Square.jpg";

import { useNavigate } from "react-router-dom";

function Blog() {
  const navigate = useNavigate();

  return (
    <section className="blog-section">
      <div className="blog-page">
        <h2 className="blog-heading">Our Food Blogs</h2>

        <div className="blog-container">
    
          <div
            className="blog-card"
            onClick={() => navigate("/blog-details")}
          >
            <img src={wraps} alt="Delicious wraps" />
            <h3>Delicious Wraps – A Perfect Bite of Happiness!</h3>
            <p>
              Enjoy the perfect combination of fresh vegetables, delicious
              sauces, and flavorful fillings wrapped in a soft tortilla.
              At Foodies, every wrap brings a delightful taste to your day.
            </p>
          </div>

          <div
            className="blog-card"
            onClick={() => navigate("/blog-pasta")}
          >
            <img src={pas} alt="Creamy and delicious pasta" />
            <h3>Pasta Lovers' Paradise – A Taste of Italy!</h3>
            <p>
              Discover the delicious world of pasta with creamy sauces,
              rich flavors, and perfectly cooked noodles. From cheesy
              favorites to spicy pasta, there is something for everyone.
            </p>
          </div>
          <div
            className="blog-card"
            onClick={() => navigate("/blog-fried")}
          >
            <img src={fri} alt="Crispy fried chicken" />
            <h3>Crispy Fried Chicken – Crunch in Every Bite!</h3>
            <p>
              Enjoy golden, crispy fried chicken with a juicy center
              and mouthwatering spices. It is the perfect choice for
              anyone craving a delicious and satisfying meal.
            </p>
          </div>

          <div
            className="blog-card"
            onClick={() => navigate("/blog-burger")}
          >
            <img src={bur} alt="Juicy and delicious burger" />
            <h3>Juicy Burgers – The Ultimate Fast Food Favorite!</h3>
            <p>
              Bite into a delicious burger filled with fresh vegetables,
              tasty sauces, and a juicy patty. Every burger is a wonderful
              combination of flavor, freshness, and satisfaction.
            </p>
          </div>

          <div
            className="blog-card"
            onClick={() => navigate("/blog-chicken")}
          >
            <img src={chi} alt="Delicious chicken dish" />
            <h3>Chicken Specials – Deliciousness on Every Plate!</h3>
            <p>
              Explore flavorful chicken dishes prepared with delicious
              spices and tempting seasonings. Whether you love spicy
              chicken or crispy favorites, every bite is full of flavor.
            </p>
          </div>

          <div
            className="blog-card"
            onClick={() => navigate("/blog-icecream")}
          >
            <img src={ice} alt="Chocolate ice cream dessert" />
            <h3>Chocolate Ice Cream – A Sweet Moment of Happiness!</h3>
            <p>
              Treat yourself to creamy chocolate ice cream with a rich,
              smooth texture and irresistible chocolate flavor. It is
              the perfect dessert to make every moment sweeter.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Blog;