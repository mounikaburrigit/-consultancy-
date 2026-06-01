import Navbar from '../../components/Navbar/Navbar'

import Footer from '../../components/Footer/Footer'

import './Uk.css'

import {
  FaUniversity,
  FaClock,
  FaGlobeEurope,
  FaUserGraduate,
} from 'react-icons/fa'

const UK = () => {
  return (
    <>
      <Navbar />

      <section className="uk-page">
        <div className="container">
          {/* HERO SECTION */}

          <div className="uk-hero">
            {/* LEFT IMAGE */}

            <div className="uk-image-side">
              <img
                src="https://images.pexels.com/photos/6146970/pexels-photo-6146970.jpeg"
                alt="Study In UK"
              />

              <div className="floating-info">
                <h3>95%</h3>

                <p>Graduate Employability Rate</p>
              </div>
            </div>

            {/* RIGHT CONTENT */}

            <div className="uk-content-side">
              <span className="uk-tag">
                STUDY IN UNITED KINGDOM
              </span>

              <h1>
                Earn A Globally Respected Degree
                From The UK
              </h1>

              <p>
                The United Kingdom is home to some of
                the world’s most prestigious universities,
                innovative research opportunities,
                and internationally recognized degrees.
              </p>

              <p>
                With shorter course durations, excellent
                career prospects, and multicultural
                campuses, the UK remains one of the
                top destinations for international students.
              </p>

              <div className="uk-buttons">
                <button className="uk-primary-btn">
                  Apply Now
                </button>

                <button className="uk-secondary-btn">
                  Explore Universities
                </button>
              </div>
            </div>
          </div>

          {/* FEATURES SECTION */}

          <div className="uk-features">
            <div className="feature-box">
              <FaUniversity />

              <h3>Elite Universities</h3>

              <p>
                Study at Oxford, Cambridge,
                Imperial College London and more.
              </p>
            </div>

            <div className="feature-box">
              <FaClock />

              <h3>1 Year Master’s</h3>

              <p>
                Complete many postgraduate programs
                in just one year.
              </p>
            </div>

            <div className="feature-box">
              <FaGlobeEurope />

              <h3>Global Recognition</h3>

              <p>
                UK qualifications are recognized
                worldwide by employers.
              </p>
            </div>

            <div className="feature-box">
              <FaUserGraduate />

              <h3>Career Growth</h3>

              <p>
                Access internships and graduate
                work opportunities after studies.
              </p>
            </div>
          </div>

          {/* UNIVERSITIES SECTION */}

          <div className="uk-universities">
            <div className="section-top">
              <span>TOP UNIVERSITIES</span>

              <h2>
                Popular Universities In UK
              </h2>
            </div>

            <div className="uk-university-grid">
              {/* CARD 1 */}

              <div className="uk-card">
                <img
                  src="https://images.pexels.com/photos/207684/pexels-photo-207684.jpeg"
                  alt="Oxford"
                />

                <div className="uk-card-content">
                  <h3>
                    University of Oxford
                  </h3>

                  <p>
                    One of the oldest and most
                    prestigious universities in
                    the world.
                  </p>

                  <button>
                    View Details
                  </button>
                </div>
              </div>

              {/* CARD 2 */}

              <div className="uk-card">
                <img
                  src="https://images.pexels.com/photos/1595391/pexels-photo-1595391.jpeg"
                  alt="Cambridge"
                />

                <div className="uk-card-content">
                  <h3>
                    University of Cambridge
                  </h3>

                  <p>
                    Globally recognized university
                    known for academic excellence.
                  </p>

                  <button>
                    View Details
                  </button>
                </div>
              </div>

              {/* CARD 3 */}

              <div className="uk-card">
                <img
                  src="https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg"
                  alt="Imperial"
                />

                <div className="uk-card-content">
                  <h3>
                    Imperial College London
                  </h3>

                  <p>
                    Top-ranked university for
                    science, engineering,
                    medicine, and business.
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

export default UK