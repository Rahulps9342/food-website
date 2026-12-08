import "./Blogs.css";

import chi from "./assets/fried.jpg";

function Chicken() {
  return (
    <section className="blog-section">
      <div className="blog-page">
        <h2 className="blog-heading">Blogs</h2>

        <div className="blog-hero">
          <div className="blog-image">
            <img src={chi} alt="Crispy and delicious fried chicken" />
          </div>

          <div className="blog-title">
            <h1>Crispy Fried Chicken – Crunch in Every Bite!</h1>
            <p className="blog-date">📆 Oct 28, 2026</p>
          </div>
        </div>

        <div className="blog-content">
          <h3>Fried Chicken – A Delicious Treat for Everyone!</h3>

          <p>
            Fried chicken is one of the most popular fast-food favorites
            around the world. Its crispy golden coating and juicy, tender
            chicken make every bite delicious. At Foodies, we love sharing
            the joy of flavorful food with our customers.
          </p>

          <p>
            Whether you enjoy crispy chicken pieces, spicy fried chicken,
            or crunchy chicken strips, there is a delicious option for
            every chicken lover. Fried chicken is perfect for lunch,
            dinner, or a tasty evening snack.
          </p>

          <h4>1. The Secret of Crispy Fried Chicken</h4>

          <p>
            The best fried chicken has a crunchy outer coating and a
            tender, juicy inside. A flavorful seasoning and a crispy
            coating create a delicious combination that makes every
            bite satisfying.
          </p>

          <h4>2. A Burst of Delicious Flavors</h4>

          <p>
            Fried chicken can be prepared with a variety of herbs,
            spices, and seasonings. From mild and savory flavors to
            spicy and bold tastes, there is something for everyone
            to enjoy.
          </p>

          <h4>3. Explore Different Types of Chicken</h4>

          <p>
            There are many varieties to try, including crispy chicken
            pieces, spicy chicken wings, chicken strips, and crunchy
            chicken burgers. Each option offers a different taste
            and texture for chicken lovers.
          </p>

          <h4>4. Fresh Ingredients Make a Difference</h4>

          <p>
            Quality chicken, flavorful seasonings, and carefully
            prepared coatings help create a delicious meal. Using
            fresh ingredients and preparing chicken properly makes
            a difference in its taste and texture.
          </p>

          <h4>5. Perfect for Sharing with Friends</h4>

          <p>
            Fried chicken is a great choice for family meals,
            weekend treats, and gatherings with friends. Serve it
            with crispy fries, tasty dips, or your favorite side
            dishes for a satisfying meal.
          </p>

          <h4>6. Choose Your Favorite Dips</h4>

          <p>
            Dips can make fried chicken even more enjoyable.
            Whether you prefer creamy mayonnaise, spicy sauces,
            or tangy dips, choosing the right accompaniment adds
            extra flavor to every bite.
          </p>

          <h4>7. Why Chicken Lovers Choose Foodies</h4>

          <p>
            At Foodies, we celebrate the flavors that make chicken
            a favorite fast-food choice. Our goal is to make every
            meal enjoyable with delicious food, exciting flavors,
            and a welcoming experience.
          </p>

          <h3>Enjoy the Crunch!</h3>

          <p>
            Are you craving crispy fried chicken? Explore the
            delicious world of chicken with Foodies and enjoy
            a satisfying combination of crunch, flavor, and
            tenderness in every bite!
          </p>
        </div>
      </div>
    </section>
  );
}

export default Chicken;