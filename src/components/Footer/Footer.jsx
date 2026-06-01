import './Footer.css'

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        {/* LEFT */}

        <div className="footer-about">
          <h2>EduVoyage</h2>

          <p>
            Helping students achieve their global
            education dreams through expert guidance,
            admissions support, scholarships,
            and visa assistance.
          </p>

          <div className="footer-socials">
            <div className="social-icon">
              <FaFacebookF />
            </div>

            <div className="social-icon">
              <FaInstagram />
            </div>

            <div className="social-icon">
              <FaLinkedinIn />
            </div>

            <div className="social-icon">
              <FaTwitter />
            </div>
          </div>
        </div>

        {/* QUICK LINKS */}

        <div className="footer-links">
          <h3>Quick Links</h3>

          <a href="/">Home</a>

          <a href="/about">About</a>

          <a href="/contact">Contact</a>

          <a href="/">Apply Now</a>
        </div>

        {/* STUDY DESTINATIONS */}

        <div className="footer-links">
          <h3>Study Destinations</h3>

          <a href="/usa">Study In USA</a>

          <a href="/canada">Study In Canada</a>

          <a href="/uk">Study In UK</a>

          <a href="/australia">
            Study In Australia
          </a>
        </div>

        {/* CONTACT */}

        <div className="footer-contact">
          <h3>Contact Us</h3>

          <div className="contact-item">
            <FaMapMarkerAlt />

            <p>Hyderabad, India</p>
          </div>

          <div className="contact-item">
            <FaPhoneAlt />

            <p>+91 9876543210</p>
          </div>

          <div className="contact-item">
            <FaEnvelope />

            <p>info@eduvoyage.com</p>
          </div>
        </div>
      </div>

      {/* BOTTOM */}

      <div className="footer-bottom">
        <p>
          © 2026 EduVoyage. All Rights Reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer