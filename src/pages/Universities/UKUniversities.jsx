import Navbar from '../../components/Navbar/Navbar'

import Footer from '../../components/Footer/Footer'

import './UKUniversities.css'

import {
  FaMapMarkerAlt,
  FaArrowRight,
  FaUniversity,
} from 'react-icons/fa'

const universities = [
  {
    id: 1,

    name: 'University of Oxford',

    location: 'Oxford, United Kingdom',

    image:
      'https://images.pexels.com/photos/207684/pexels-photo-207684.jpeg',

    type: 'World Ranked University',
  },

  {
    id: 2,

    name: 'University of Cambridge',

    location: 'Cambridge, United Kingdom',

    image:
      'https://images.pexels.com/photos/1595391/pexels-photo-1595391.jpeg',

    type: 'Research Excellence',
  },

  {
    id: 3,

    name: 'Imperial College London',

    location: 'London, United Kingdom',

    image:
      'https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg',

    type: 'Innovation & Technology',
  },
]

const UKUniversities = () => {
  return (
    <>
      <Navbar />

      <section className="uk-universities-page">
        {/* HERO */}

        <div className="uk-universities-hero">
          <div className="container">
            <div className="uk-hero-content">
              <span>
                TOP UNIVERSITIES IN UK
              </span>

              <h1>
                Study At Prestigious Universities
                In The United Kingdom
              </h1>

              <p>
                Discover globally recognized universities
                in the UK offering academic excellence,
                advanced research opportunities,
                shorter course durations, and
                outstanding career growth.
              </p>
            </div>
          </div>
        </div>

        {/* UNIVERSITIES */}

        <div className="container">
          <div className="uk-university-wrapper">
            {universities.map(each => (
              <div
                className="uk-university-card"
                key={each.id}
              >
                {/* LEFT IMAGE */}

                <div className="uk-card-image">
                  <img
                    src={each.image}
                    alt={each.name}
                  />
                </div>

                {/* RIGHT CONTENT */}

                <div className="uk-card-content">
                  <div className="uk-badge">
                    <FaUniversity />

                    <span>
                      {each.type}
                    </span>
                  </div>

                  <h2>{each.name}</h2>

                  <div className="uk-location">
                    <FaMapMarkerAlt />

                    <p>{each.location}</p>
                  </div>

                  <p className="uk-description">
                    Experience world-class education,
                    international exposure, advanced
                    learning systems, and globally
                    respected qualifications from one
                    of the UK’s top universities.
                  </p>

                  <button>
                    Explore University
                    <FaArrowRight />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default UKUniversities