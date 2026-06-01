import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'

import './About.css'

import {
  FaGlobe,
  FaUserGraduate,
  FaUniversity,
  FaAward,
} from 'react-icons/fa'

const About = () => {
  return (
    <>
      <Navbar />

      <section className="about-page">
        <div className="container">
          {/* TOP SECTION */}

          <div className="about-hero">
            <div className="about-left">
              <span className="about-tag">
                ABOUT EDUVOYAGE
              </span>

              <h1>
                Building Global Careers Through
                International Education
              </h1>

              <p>
                EduVoyage is a trusted study abroad
                consultancy helping students achieve
                their dreams of studying in top
                universities across USA, Canada,
                UK, Australia, and Europe.
              </p>

              <p>
                We provide complete admission guidance,
                university shortlisting, visa support,
                scholarship assistance, SOP guidance,
                and career counseling.
              </p>

              <button>
                Explore Programs
              </button>
            </div>

            {/* RIGHT IMAGE */}

            <div className="about-right">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80"
                alt="students"
              />
            </div>
          </div>

          {/* STATS */}

          <div className="about-stats">
            <div className="about-stat-card">
              <FaUserGraduate />

              <h2>10K+</h2>

              <p>Students Guided</p>
            </div>

            <div className="about-stat-card">
              <FaGlobe />

              <h2>20+</h2>

              <p>Countries</p>
            </div>

            <div className="about-stat-card">
              <FaUniversity />

              <h2>500+</h2>

              <p>Partner Universities</p>
            </div>

            <div className="about-stat-card">
              <FaAward />

              <h2>98%</h2>

              <p>Visa Success Rate</p>
            </div>
          </div>

          {/* WHY CHOOSE */}

          <div className="why-section">
            <div className="why-left">
              <h2>
                Why Students Choose EduVoyage
              </h2>

              <p>
                Our consultancy focuses on providing
                personalized guidance and helping
                students choose the best universities
                and career opportunities globally.
              </p>
            </div>

            <div className="why-grid">
              <div className="why-card">
                <h3>Expert Counselors</h3>

                <p>
                  Professional counselors for
                  university and career guidance.
                </p>
              </div>

              <div className="why-card">
                <h3>Scholarship Support</h3>

                <p>
                  Guidance for scholarships and
                  financial assistance programs.
                </p>
              </div>

              <div className="why-card">
                <h3>Visa Assistance</h3>

                <p>
                  End-to-end visa application
                  and interview preparation support.
                </p>
              </div>

              <div className="why-card">
                <h3>Global Universities</h3>

                <p>
                  Access to top-ranked universities
                  across multiple countries.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default About