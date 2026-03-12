import React from "react";
import "./ContactPage.css";

function ContactPage() {
  return (
    <div className="contact-container">
      <div className="contact-left">
        <p className="contact-title">Contact us</p>

        <h1 className="main-heading">
          Let’s Build a Brighter <br /> Future Together
        </h1>

        <div className="contact-info">
          <h3>Contact Information</h3>
          <p>Address: 123 Windere Solar Avenue,<br/>Dhaka, Bangladesh</p>
          <p>Phone: +880 123 456 789</p>
          <p>Email: info@windere.com</p>
        </div>

        <div className="quick-links">
          <h3>Quick links</h3>
          <p>Home &nbsp;&nbsp; About &nbsp;&nbsp; How it Works &nbsp;&nbsp; Services</p>
        </div>
      </div>

      <div className="contact-right">
        <form className="contact-form">
          <div className="row">
            <div className="input-group">
              <label>Firstname</label>
              <input type="text" />
            </div>

            <div className="input-group">
              <label>Last name</label>
              <input type="text" />
            </div>
          </div>

          <div className="input-group">
            <label>Email address</label>
            <input type="email" />
          </div>

          <div className="input-group">
            <label>Phone number</label>
            <input type="text" />
          </div>

          <div className="input-group">
            <label>How can we help you?</label>
            <textarea rows="5"></textarea>
          </div>

          <button className="send-btn">Send Message</button>
        </form>
      </div>

      <div className="footer">
        <p>© 2025 Windere Solar. All Rights Reserved.</p>
        <p>Terms & conditions &nbsp;&nbsp; Privacy Policy</p>
        <p>Lets go top ⬆</p>
      </div>
    </div>
  );
}

export default ContactPage;