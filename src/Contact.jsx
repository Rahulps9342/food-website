
import "./Contact.css";
import cont from "./assets/mobile.png";
import as from "./assets/as.jpg";

function Contact() {
  return (
    <div className="contact-main">

      <section className="contact-hero">
        <img
          src={cont}
          alt="Welcome to Foodies"
          className="contact-hero-image"
        />

        <div className="contact-hero-overlay">
          <div className="contact-hero-content">
            <h2>Contact Us</h2>
            <p>We would love to hear from you!</p>
          </div>
        </div>
      </section>

      <section className="acontact" id="contact">
        <div className="contact-content">
          <h1>Get in Touch</h1>

          <div className="tcontact">
            <p>
              Have a question or craving something delicious?
              We would love to hear from you! Contact Foodies
              for enquiries, feedback, or assistance.
            </p>

            <p>📍 Coimbatore, Tamil Nadu</p>
            <p>📞 +91 98765 43210</p>
            <p>✉️ foodies@gmail.com</p>
          </div>
        </div>

        <div className="contact-image">
          <img src={as} alt="Foodies restaurant" />
        </div>
      </section>

      <section className="contact-page">
        <form className="contact-form">
          <h2>Send Us a Message</h2>

          <label htmlFor="contact-name">Your Name</label>
          <input
            id="contact-name"
        
          />

          <div className="contact-input-row">
            <div className="contact-field">
              <label htmlFor="contact-email">Your Email</label>
              <input
                id="contact-email"
             
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-phone">Your Phone</label>
              <input
                id="contact-phone"
             
              />
            </div>
          </div>

          <label htmlFor="contact-message">Your Message</label>
          <textarea
            id="contact-message"
          />

          <button type="submit">Send Message</button>
        </form>

        <div className="contact-info">
          <h1>Contact Foodies</h1>

          <p className="contact-description">
            Have questions about our menu, food orders, or
            reservations? Get in touch with our friendly team.
            We are always happy to help!
          </p>

          <h3>Opening Hours</h3>

          <p className="opening-hours">
            Monday - Saturday: 8:00 AM - 10:00 PM
          </p>

          <p className="opening-hours">
            Sunday: 10:00 AM - 11:00 PM
          </p>
        </div>
      </section>

      <section className="map-section">
        <iframe
          title="Foodies location in Coimbatore"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14760.059757344901!2d77.05465562861407!3d10.887792522184137!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba851006997da5f%3A0x805ab166fe718ced!2sAce%20warriors!5e0!3m2!1sen!2sin!4v1792654957411!5m2!1sen!2sin"
          loading="lazy"
          allowFullScreen
        />
      </section>
    </div>
  );
}

export default Contact;