import "./About.css";
import about from "./assets/Screenshot 2026-10-21 105527.png";
import image from "./assets/Ouro-Bengaluru_1-1.jpeg";
import group from "./assets/group.png";
import manager from "./assets/manager.png";
import sappl from "./assets/supplier.png";
import com from "./assets/computer.png";
import goo from "./assets/Screenshot 2026-10-21 131857.png";
import app from "./assets/Screenshot 2026-10-21 131917.png";

function About() {
  return (
    <div className="about-main">

      <section className="zomato-hero">
        <img
          src={about}
          alt="Foodies delivery"
          className="zomato-hero-image"
        />

        <div className="zomato-hero-overlay"></div>

        <div className="zomato-hero-content">
          <div className="about-description">
            <h2>We Serve Happiness, One Bite at a Time!</h2>

            <p>
              Welcome to Foodies, where great taste meets fresh
              ingredients! We believe food is more than just a meal —
              it is an experience that brings people together. Our
              mission is to deliver delicious food, excellent service,
              and unforgettable dining experiences to every customer.
              We aim to become a favourite destination for food lovers
              by combining great flavours, friendly service, and a
              welcoming atmosphere.
            </p>

            <h5>Foodies — Good Food, Great Mood!</h5>
          </div>
        </div>
      </section>

      <section className="amain" id="about">
        <div className="about-content">
          <h1>We Invite You to Visit</h1>

          <div className="tabout">
            <p>
              Founded in 2020, Foodies was created with a passion for
              delicious food and excellent customer service. Our goal
              is to bring fresh, tasty, and high-quality food to
              everyone. At Foodies, we offer a wide variety of dishes,
              including burgers, pizza, fried chicken, wraps, and
              desserts.
            </p>
          </div>

          <div className="tabout">
            <h3>Our Vision</h3>
            <p>
              Our vision is to become a trusted and favourite food
              destination for everyone. We aim to bring people together
              through great taste, quality ingredients, and friendly
              service.
            </p>
          </div>

          <div className="tabout">
            <h3>Our Mission</h3>
            <p>
              Our mission is to serve fresh, delicious, and
              high-quality food at affordable prices. We aim to provide
              excellent customer service and maintain the highest
              standards of hygiene.
            </p>
          </div>
        </div>

        <div className="about-image">
          <img src={image} alt="Our restaurant" />
        </div>
      </section>

      <section className="services-section">
        <div className="services">

          <div className="heading">
            <h1>
              Bringing Food Lovers Together, One Delicious Order at a Time
            </h1>

            <p>
              With Foodies, we bring together food lovers, restaurant
              partners, and delivery partners through a seamless food
              delivery experience. From discovering favourite dishes
              to enjoying freshly prepared meals at home, Foodies makes
              every order simple, convenient, and delicious.
            </p>
          </div>

          <div className="service-container">

            <div className="service-card">
              <img src={group} alt="Food delivery partners" />
              <h3>Delivery Partners</h3>
              <p>
                Our delivery partners help bring freshly prepared meals
                to customers quickly and conveniently.
              </p>
            </div>

            <div className="service-card">
              <img src={manager} alt="Restaurant partners" />
              <h3>Restaurant Partners</h3>
              <p>
                Restaurants partner with Foodies to showcase their
                dishes, reach more customers, and grow their businesses.
              </p>
            </div>

            <div className="service-card">
              <img src={sappl} alt="Our delivery team" />
              <h3>Our Delivery Team</h3>
              <p>
                We create opportunities for delivery partners while
                bringing delicious meals straight to customers.
              </p>
            </div>

          </div>
        </div>
      </section>

      <section className="download">
        <div className="content">
          <h1>Download the App Now</h1>

          <p>
            Experience seamless online ordering on the
            <br />
            Foodies app.
          </p>

          <div className="app">
            <img
              src={goo}
              className="goo"
              alt="Get it on Google Play"
            />

            <img
              src={app}
              className="goo"
              alt="Download on the App Store"
            />
          </div>

          <div className="phone">
            <h3>Scan the QR code to</h3>
            <h3>download the app</h3>

            <img src={com} alt="Scan to download the app" />
          </div>
        </div>
      </section>

    </div>
  );
}

export default About;