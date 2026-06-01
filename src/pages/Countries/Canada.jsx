import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import "./Canada.css";

import {
  FaUniversity,
  FaDollarSign,
  FaBriefcase,
  FaGlobeAmericas,
} from "react-icons/fa";

const Canada = () => {
  return (
    <>
      <Navbar />

      <section className="canada-page">
        <div className="container">
          {/* HERO SECTION */}

          <div className="canada-hero">
            <div className="canada-left">
              <span className="country-tag">STUDY IN CANADA</span>

              <h1>Build Your Future With Canadian Education</h1>

              <p>
                Canada is one of the most preferred destinations for
                international students because of its globally recognized
                universities, affordable tuition fees, and excellent career
                opportunities.
              </p>

              <div className="hero-buttons">
                <button className="primary-btn">Apply Now</button>

                <button className="secondary-btn">Explore Universities</button>
              </div>
            </div>

            {/* IMAGE */}

            <div className="canada-right">
              <img
                src="https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg"
                alt="Study Canada"
              />
            </div>
          </div>

          {/* BENEFITS */}

          <div className="benefits-grid">
            <div className="benefit-card">
              <FaUniversity />

              <h3>Top Universities</h3>

              <p>
                Study at world-ranked universities like University of Toronto
                and McGill.
              </p>
            </div>

            <div className="benefit-card">
              <FaDollarSign />

              <h3>Affordable Fees</h3>

              <p>
                Lower tuition fees with scholarship opportunities for
                international students.
              </p>
            </div>

            <div className="benefit-card">
              <FaBriefcase />

              <h3>Work Opportunities</h3>

              <p>
                Students can work part-time and gain international work
                experience.
              </p>
            </div>

            <div className="benefit-card">
              <FaGlobeAmericas />

              <h3>Global Exposure</h3>

              <p>
                Experience multicultural environment and global networking
                opportunities.
              </p>
            </div>
          </div>

          {/* UNIVERSITIES */}

          <div className="universities-section">
            <div className="section-heading">
              <h2>Top Universities In Canada</h2>

              <p>
                Explore globally ranked universities for international students.
              </p>
            </div>

            <div className="universities-grid">
              {/* CARD 1 */}

              <div className="university-card">
                <img
                  src="https://images.pexels.com/photos/207684/pexels-photo-207684.jpeg"
                  alt="University"
                />

                <div className="university-content">
                  <h3>University of Toronto</h3>

                  <p>
                    One of the top universities in Canada known for research and
                    innovation.
                  </p>

                  <button>View Details</button>
                </div>
              </div>

              {/* CARD 2 */}

              <div className="university-card">
                <img
                  src="https://images.pexels.com/photos/1595391/pexels-photo-1595391.jpeg"
                  alt="University"
                />

                <div className="university-content">
                  <h3>McGill University</h3>

                  <p>
                    Globally recognized university offering excellent academic
                    programs and research.
                  </p>

                  <button>View Details</button>
                </div>
              </div>

              {/* CARD 3 */}

              <div className="university-card">
                <img
                  src="https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg"
                  alt="University"
                />

                <div className="university-content">
                  <h3>University of British Columbia</h3>

                  <p>
                    Leading Canadian university with world-class education and
                    campus experience.
                  </p>

                  <button>View Details</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Canada;
