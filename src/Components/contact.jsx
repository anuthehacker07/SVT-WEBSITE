import React from "react";

function Contact() {
  return (
    <section className="page" style={{ backgroundColor: " #f4c6d8" }}>
      <h1>Contact Us</h1>
 
      <p className="shop-name">Sri Veni Tailoring 🎀</p>

      <div className="contact-icons">
        {/* Instagram */}
        <a
          href="https://www.instagram.com/srivenitailoring"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="https://www.instagram.com/static/images/ico/favicon-192.png/68d99ba29cc8.png"
            alt="Instagram"
            width="40"
            height="40"
          />
        </a>

        {/* WhatsApp */}
        <a
          href="https://wa.me/919865231246"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
            alt="WhatsApp"
            width="40"
            height="40"
          />
        </a>

    
      </div>

      <p className="contact-number">For contact:
        📞 9865231246</p>
      
    </section>
  );
}

export default Contact;