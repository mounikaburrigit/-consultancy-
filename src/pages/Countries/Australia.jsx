import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import "./Australia.css";

import {
  FaUniversity,
  FaBriefcase,
  FaGlobeAsia,
  FaPlaneDeparture,
} from "react-icons/fa";

const Australia = () => {
  return (
    <>
      <Navbar />

      <section className="australia-page">
        <div className="container">
          {/* HERO SECTION */}

          <div className="australia-hero">
            <div className="australia-left">
              <span className="country-tag">STUDY IN AUSTRALIA</span>

              <h1>Build Your Global Career With Australian Education</h1>

              <p>
                Australia is one of the most preferred destinations for
                international students because of its world-class universities,
                innovative education system, and excellent career opportunities.
              </p>

              <div className="hero-buttons">
                <button className="primary-btn">Apply Now</button>

                <button className="secondary-btn">Explore Universities</button>
              </div>
            </div>

            {/* IMAGE */}

            <div className="australia-right">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80"
                alt="study australia"
              />
            </div>
          </div>

          {/* BENEFITS */}

          <div className="benefits-grid">
            <div className="benefit-card">
              <FaUniversity />

              <h3>Top Universities</h3>

              <p>
                Study at globally recognized universities like Melbourne,
                Monash, and ANU.
              </p>
            </div>

            <div className="benefit-card">
              <FaBriefcase />

              <h3>Career Opportunities</h3>

              <p>
                Excellent internships and post-study work opportunities for
                students.
              </p>
            </div>

            <div className="benefit-card">
              <FaGlobeAsia />

              <h3>Global Recognition</h3>

              <p>
                Australian degrees are highly respected and accepted worldwide.
              </p>
            </div>

            <div className="benefit-card">
              <FaPlaneDeparture />

              <h3>Student Lifestyle</h3>

              <p>
                Safe environment, multicultural society, and high-quality
                student life.
              </p>
            </div>
          </div>

          {/* UNIVERSITIES */}

          <div className="universities-section">
            <div className="section-heading">
              <h2>Top Universities In Australia</h2>

              <p>Explore top-ranked universities for international students.</p>
            </div>

            <div className="universities-grid">
              <div className="university-card">
                <img
                  src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80"
                  alt="University"
                />

                <div className="university-content">
                  <h3>University of Melbourne</h3>

                  <p>
                    One of Australia's leading universities known for research
                    and innovation.
                  </p>

                  <button>View Details</button>
                </div>
              </div>

              <div className="university-card">
                <img
                  src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80"
                  alt="University"
                />
                <div className="university-content">
                  <h3>Monash University</h3>

                  <p>
                    Internationally recognized university with strong academic
                    excellence.
                  </p>

                  <button>View Details</button>
                </div>
              </div>

              <div className="university-card">
                <img
                  src="https://images.pexels.com/photos/207684/pexels-photo-207684.jpeg"
                  alt="University"
                />

                <div className="university-content">
                  <h3>Australian National University</h3>

                  <p>
                    Globally ranked university known for research and student
                    success.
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

export default Australia;
