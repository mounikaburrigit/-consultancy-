import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import "./contact.css"

const Contact = () => {
  return (
    <>
      <Navbar />

      <section className="contact-page">
        <div className="container">
          <div className="contact-grid">
            <div>
              <h1>
                Start Your Study Abroad Journey
              </h1>

              <p>
                Get expert guidance for admissions,
                scholarships, and visa assistance.
              </p>
            </div>

            <form className="contact-form">
              <input
                type="text"
                placeholder="Your Name"
              />

              <input
                type="email"
                placeholder="Your Email"
              />

              <input
                type="text"
                placeholder="Preferred Country"
              />

              <textarea
                placeholder="Message"
              ></textarea>

              <button type="submit">
                Apply Now
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default Contact