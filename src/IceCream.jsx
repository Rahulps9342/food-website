import "./Blogs.css";

import ice from "./assets/Chocolate-Ice-Cream-in-a-Dish-Square.jpg";

function IceCream() {
  return (
    <section className="blog-section">
      <div className="blog-page">
        <h2 className="blog-heading">Blogs</h2>

        <div className="blog-hero">
          <div className="blog-image">
            <img src={ice} alt="Delicious chocolate ice cream" />
          </div>

          <div className="blog-title">
            <h1>Chocolate Ice Cream – A Sweet Moment of Happiness!</h1>
            <p className="blog-date">📆 Oct 28, 2026</p>
          </div>
        </div>

        <div className="blog-content">
          <h3>Ice Cream – A Delicious Treat for Everyone!</h3>

          <p>
            Ice cream is one of the most loved desserts around the world.
            Its smooth texture, creamy taste, and delicious flavors make
            it a perfect treat for people of all ages. At Foodies, we
            believe every scoop brings a little happiness.
          </p>

          <p>
            Whether you enjoy chocolate, vanilla, strawberry, or
            butterscotch, there is a flavor for every dessert lover.
            Ice cream is perfect after a meal, during a celebration,
            or whenever you want to enjoy something sweet.
          </p>

          <h4>1. A World of Delicious Flavors</h4>

          <p>
            Ice cream comes in many exciting flavors. Chocolate offers
            a rich taste, vanilla provides a classic sweetness, and
            strawberry brings a fruity flavor. Exploring different
            varieties makes every dessert experience special.
          </p>

          <h4>2. Chocolate Lovers' Favorite</h4>

          <p>
            Chocolate ice cream is a favorite among people who love
            rich and creamy desserts. Its smooth texture and deep
            chocolate flavor make it a wonderful choice on its own
            or with your favorite toppings.
          </p>

          <h4>3. The Magic of Creamy Texture</h4>

          <p>
            A good scoop of ice cream has a smooth and creamy texture
            that melts gently in your mouth. Its delicious consistency
            and balanced sweetness make every spoonful enjoyable.
          </p>

          <h4>4. Add Your Favorite Toppings</h4>

          <p>
            You can make your ice cream even more exciting with
            chocolate chips, nuts, sprinkles, fruit pieces, or
            chocolate sauce. Choose your favorite toppings to create
            a dessert that matches your taste.
          </p>

          <h4>5. Perfect for Every Celebration</h4>

          <p>
            Ice cream is a wonderful addition to birthdays, family
            gatherings, parties, and special occasions. Sharing a
            delicious dessert with friends and family makes happy
            moments even more memorable.
          </p>

          <h4>6. Enjoy Ice Cream in Different Ways</h4>

          <p>
            Ice cream can be enjoyed in a cup, a crunchy cone, or
            alongside cakes and brownies. You can also try delicious
            sundaes with sauces and toppings for an extra-special
            dessert experience.
          </p>

          <h4>7. Sweet Moments at Foodies</h4>

          <p>
            At Foodies, we celebrate the sweet flavors that make
            desserts enjoyable. Whether you prefer classic chocolate
            or want to explore new flavors, ice cream is a delightful
            way to finish your meal with a smile.
          </p>

          <h3>Make Every Moment Sweeter!</h3>

          <p>
            Ready for a sweet treat? Explore the delicious world of
            ice cream with Foodies and enjoy your favorite flavors.
            Every scoop is an opportunity to relax, refresh, and
            create a happy moment!
          </p>
        </div>
      </div>
    </section>
  );
}

export default IceCream;