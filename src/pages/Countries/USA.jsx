import Navbar from '../../components/Navbar/Navbar'

import Footer from '../../components/Footer/Footer'

import './Usa.css'

import {
  FaUniversity,
  FaLaptopCode,
  FaBriefcase,
  FaDollarSign,
} from 'react-icons/fa'

const USA = () => {
  return (
    <>
      <Navbar />

      <section className="usa-page">
        <div className="container">
          {/* HERO */}

          <div className="usa-hero">
            <div className="usa-content">
              <span className="usa-tag">
                STUDY IN USA
              </span>

              <h1>
                Transform Your Career With
                American Education
              </h1>

              <p>
                The United States is one of the most
                preferred destinations for international
                students because of its globally ranked
                universities, cutting-edge research,
                innovation-driven education, and
                excellent career opportunities.
              </p>

              <div className="usa-buttons">
                <button className="usa-primary-btn">
                  Apply Now
                </button>

                <button className="usa-secondary-btn">
                  Explore Universities
                </button>
              </div>

              {/* STATS */}

              <div className="usa-stats">
                <div className="usa-stat-box">
                  <h2>4000+</h2>

                  <p>Universities</p>
                </div>

                <div className="usa-stat-box">
                  <h2>1M+</h2>

                  <p>International Students</p>
                </div>

                <div className="usa-stat-box">
                  <h2>95%</h2>

                  <p>Career Opportunities</p>
                </div>
              </div>
            </div>

            {/* IMAGE */}

            <div className="usa-image">
              <img
                src="https://images.pexels.com/photos/6147369/pexels-photo-6147369.jpeg"
                alt="Study USA"
              />
            </div>
          </div>

          {/* FEATURES */}

          <div className="usa-features">
            <div className="usa-feature-card">
              <FaUniversity />

              <h3>Top Universities</h3>

              <p>
                Study at MIT, Stanford,
                Harvard, and other globally
                ranked universities.
              </p>
            </div>

            <div className="usa-feature-card">
              <FaLaptopCode />

              <h3>Innovation & Research</h3>

              <p>
                Access world-class labs,
                research programs, and
                technology-driven education.
              </p>
            </div>

            <div className="usa-feature-card">
              <FaBriefcase />

              <h3>Career Opportunities</h3>

              <p>
                Internship opportunities,
                OPT programs, and high-paying
                career paths after graduation.
              </p>
            </div>

            <div className="usa-feature-card">
              <FaDollarSign />

              <h3>Scholarships</h3>

              <p>
                Merit-based scholarships and
                financial aid for international
                students.
              </p>
            </div>
          </div>

          {/* UNIVERSITIES */}

          <div className="usa-universities">
            <div className="usa-heading">
              <span>TOP UNIVERSITIES</span>

              <h2>
                Popular Universities In USA
              </h2>
            </div>

            <div className="usa-university-grid">
              {/* CARD 1 */}

              <div className="usa-card">
                <img
                  src="https://images.pexels.com/photos/207684/pexels-photo-207684.jpeg"
                  alt="MIT"
                />

                <div className="usa-card-content">
                  <h3>
                    Massachusetts Institute of Technology
                  </h3>

                  <p>
                    World-renowned university for
                    engineering, technology,
                    and innovation.
                  </p>

                  <button>
                    View Details
                  </button>
                </div>
              </div>

              {/* CARD 2 */}

              <div className="usa-card">
                <img
                  src="https://images.pexels.com/photos/1595391/pexels-photo-1595391.jpeg"
                  alt="Stanford"
                />

                <div className="usa-card-content">
                  <h3>
                    Stanford University
                  </h3>

                  <p>
                    Globally recognized university
                    known for entrepreneurship
                    and research excellence.
                  </p>

                  <button>
                    View Details
                  </button>
                </div>
              </div>

              {/* CARD 3 */}

              <div className="usa-card">
                <img
                  src="https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg"
                  alt="Harvard"
                />

                <div className="usa-card-content">
                  <h3>
                    Harvard University
                  </h3>

                  <p>
                    Prestigious Ivy League university
                    offering world-class education
                    and global recognition.
                  </p>

                  <button>
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default USA