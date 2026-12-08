
import "./Reservations.css";
import burger from "./assets/table.png";

function Booking() {
  return (
    <div className="booking-container">
      <div className="booking-content">
        <div className="booking-form-section">
          <h1>BOOKING</h1>

          <form>
            <div className="booking-row">
              <div className="booking-field">
                <label>Date</label>
                <input type="date" />
              </div>

              <div className="booking-field">
                <label>Time</label>
                <input type="time"></input>
              </div>
            </div>

            <div className="booking-field">
              <label>People</label>
              <input type="number"></input>
            </div>

            <div className="booking-row">
              <div className="booking-field">
                <label>First name</label>
                <input type="text"/>
              </div>

              <div className="booking-field">
                <label>Last name</label>
                <input type="text"/>
              </div>
            </div>

            <div className="booking-row">
              <div className="booking-field">
                <label>Email</label>
                <input type="email"/>
              </div>

              <div className="booking-field">
                <label>Phone</label>
                <input type="tel"/>
              </div>
            </div>

            <div className="booking-field">
              <label>Comments</label>
              <textarea></textarea>
            </div>

            <button type="submit" className="booking-button">
              Book a table
            </button>
          </form>
        </div>

        <div className="booking-image-section">
          <img src={burger} alt="Delicious burger" />
        </div>
      </div>
    </div>
  );
}

export default Booking;