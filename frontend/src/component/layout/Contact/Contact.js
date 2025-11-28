import React from "react";
import "./Contact.css";
import { Button } from "@material-ui/core";

const Contact = () => {
  return (
    <div className="contactContainer">
      <div className="contactWrapper">
        <div className="contactText">
          <h2>We are here to help!</h2>
          <p><b>
            Let us know how we can best serve you. Use the contact form to email us
            or select from the topics below that best fit your needs. 
            </b></p>
        </div>

        <form className="contactForm">
          <input type="text" placeholder="Name" required />
          <input type="email" placeholder="Email" required />
          <input type="tel" placeholder="Phone number" />
          <textarea placeholder="Comment" rows="4" required />
          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
