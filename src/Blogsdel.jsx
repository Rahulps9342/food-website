import "./Blogs.css";

import piz from "./assets/wraps.jpg";

function Blogdel() {
  return (
    <section className="blog-section">
      <div className="blog-page">
        <h2 className="blog-heading">Blogs</h2>

        <div className="blog-hero">
          <div className="blog-image">
            <img src={piz} alt="Promoting a local business online" />
          </div>

          <div className="blog-title">
            <h1>Delicious Wraps – A Perfect Bite of Happiness!</h1>
            <p className="blog-date">📆 Jan 02, 2026</p>
          </div>
        </div>

        <div className="blog-content">
          <h3>Delicious Wraps – A Perfect Bite of Happiness!</h3>

          <p>
            At Foodies, we believe that great food brings people together. Our
            wraps are prepared to deliver delicious flavors and a satisfying
            experience with every bite. Whether you prefer something spicy,
            cheesy, crispy, or fresh, we have something special for you. We
            focus on combining delicious ingredients and exciting flavors to
            make every meal memorable. Our goal is to turn simple ingredients
            into extraordinary food that keeps you coming back for more!
          </p>

          <p>
            Another effective way to promote your local business online is by
            creating engaging content that connects with your target audience.
            Share product photos, customer testimonials, special offers, and
            behind-the-scenes videos on social media platforms like Instagram
            and Facebook. Use relevant local keywords and location tags to help
            nearby customers discover your business. You can also collaborate
            with local influencers and other businesses to expand your reach and
            attract new customers. Regularly monitor your website traffic and
            social media engagement to improve your marketing strategy and build
            long-term customer relationships.
          </p>

          <h4>1.A Variety of Delicious Flavors</h4>

          <p>
           From spicy chicken and crispy paneer to fresh vegetables and cheesy fillings, wraps come in many exciting flavors. Every wrap offers a unique combination of ingredients that satisfies different tastes and cravings.
          </p>

          <h4>2.Fresh Ingredients in Every Bite</h4>

          <p>
           The secret to a delicious wrap is the freshness of its ingredients. Fresh vegetables, tender chicken, soft tortillas, and flavorful sauces come together to create a satisfying meal.
          </p>

          <h4>3.Explore Different Types of Wraps</h4>

          <p>
           There is a wrap for every food lover! Chicken wraps are perfect for those who enjoy savory flavors, paneer wraps offer a delicious vegetarian option, and veggie wraps are filled with colorful and crunchy ingredients.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Blogdel;
