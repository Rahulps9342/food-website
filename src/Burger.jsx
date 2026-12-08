
import "./Blogs.css";

import bur from "./assets/burger.jpg";

function Burger() {
  return (
    <section className="blog-section">
      <div className="blog-page">
        <h2 className="blog-heading">Blogs</h2>

        <div className="blog-hero">
          <div className="blog-image">
            <img src={bur} alt="Juicy and delicious burger" />
          </div>

          <div className="blog-title">
            <h1>Juicy Burgers – The Ultimate Fast Food Favorite!</h1>
            <p className="blog-date">📆 Oct 28, 2026</p>
          </div>
        </div>

        <div className="blog-content">
          <h3>Burgers – A Delicious Bite of Happiness!</h3>

          <p>
            Burgers are one of the world's most popular fast-food favorites.
            With soft buns, juicy patties, fresh vegetables, melted cheese,
            and flavorful sauces, every burger offers a delicious combination
            of taste and texture. At Foodies, we believe a great burger can
            turn an ordinary meal into a memorable experience.
          </p>

          <p>
            Whether you love classic cheeseburgers, spicy chicken burgers,
            or veggie burgers, there is a perfect choice for every food
            lover. The combination of fresh ingredients, tasty toppings,
            and delicious sauces makes burgers satisfying and enjoyable.
            They are perfect for lunch, dinner, or a quick bite with friends.
          </p>

          <h4>1. A Perfect Combination of Flavors</h4>

          <p>
            A delicious burger brings together soft buns, flavorful patties,
            crunchy lettuce, juicy tomatoes, and tasty sauces. Each ingredient
            adds its own flavor and texture, creating a satisfying bite
            from beginning to end.
          </p>

          <h4>2. Cheese Lovers' Favorite</h4>

          <p>
            Cheese burgers are a favorite for people who enjoy rich and
            creamy flavors. Melted cheese adds extra taste to a juicy patty,
            while fresh vegetables and sauces complete this classic
            fast-food combination.
          </p>

          <h4>3. Explore Different Types of Burgers</h4>

          <p>
            There are many delicious burgers to discover, including classic
            beef burgers, crispy chicken burgers, spicy chicken burgers,
            and vegetarian burgers. Each variety offers a unique taste,
            making it easy to find a burger that matches your cravings.
          </p>

          <h4>4. Fresh Ingredients Make a Difference</h4>

          <p>
            Fresh lettuce, ripe tomatoes, onions, soft buns, and flavorful
            patties help create a delicious burger. When these ingredients
            come together in the right combination, they provide a wonderful
            balance of freshness, flavor, and texture.
          </p>

          <h4>5. Perfect for Every Occasion</h4>

          <p>
            Burgers are a great choice for a quick lunch, an evening snack,
            or a meal with friends and family. Pair your favorite burger
            with crispy fries and a refreshing drink to enjoy a satisfying
            fast-food meal.
          </p>

          <h4>6. Customize Your Favorite Burger</h4>

          <p>
            One of the best things about burgers is that you can customize
            them to suit your taste. Add extra cheese, choose your favorite
            sauce, include fresh vegetables, or try a spicy topping to
            create a burger that you truly love.
          </p>

          <h4>7. Our Love for Burgers at Foodies</h4>

          <p>
            At Foodies, we celebrate the delicious flavors that make burgers
            a favorite among food lovers. From classic combinations to
            exciting flavors, burgers bring comfort and happiness to every
            meal. We believe every bite should be full of taste and joy.
          </p>

          <h3>Take a Bite of Happiness!</h3>

          <p>
            Ready to satisfy your burger cravings? Explore the delicious
            world of burgers with Foodies and discover your next favorite.
            Enjoy the perfect combination of juicy fillings, fresh
            ingredients, and mouthwatering flavors in every bite!
          </p>
        </div>
      </div>
    </section>
  );
}

export default Burger;