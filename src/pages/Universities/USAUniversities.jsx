import Navbar from '../../components/Navbar/Navbar'

import Footer from '../../components/Footer/Footer'

import './USAUniversities.css'

import {
  FaMapMarkerAlt,
  FaArrowRight,
  FaStar,
} from 'react-icons/fa'

const universities = [
  {
    id: 1,

    name: 'Massachusetts Institute of Technology',

    location: 'Cambridge, USA',

    image:
      'https://images.pexels.com/photos/207684/pexels-photo-207684.jpeg',

    ranking: 'World #1',
  },

  {
    id: 2,

    name: 'Stanford University',

    location: 'California, USA',

    image:
      'https://images.pexels.com/photos/1595391/pexels-photo-1595391.jpeg',

    ranking: 'Top Innovation',
  },

  {
    id: 3,

    name: 'Harvard University',

    location: 'Massachusetts, USA',

    image:
      'https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg',

    ranking: 'Ivy League',
  },
]

const USAUniversities = () => {
  return (
    <>
      <Navbar />

      <section className="usa-universities-page">
        {/* HERO */}

        <div className="usa-universities-hero">
          <div className="container">
            <div className="usa-hero-content">
              <span>
                TOP UNIVERSITIES IN USA
              </span>

              <h1>
                Discover World-Class Education
                In The United States
              </h1>

              <p>
                Explore prestigious universities in
                the USA offering innovation-driven
                education, advanced research,
                scholarships, and outstanding
                global career opportunities.
              </p>
            </div>
          </div>
        </div>

        {/* UNIVERSITY CARDS */}

        <div className="container">
          <div className="usa-university-wrapper">
            {universities.map(each => (
              <div
                className="usa-university-card"
                key={each.id}
              >
                {/* IMAGE */}

                <div className="usa-card-image">
                  <img
                    src={each.image}
                    alt={each.name}
                  />

                  <div className="usa-ranking">
                    <FaStar />

                    <span>
                      {each.ranking}
                    </span>
                  </div>
                </div>

                {/* CONTENT */}

                <div className="usa-card-content">
                  <div className="usa-location">
                    <FaMapMarkerAlt />

                    <p>{each.location}</p>
                  </div>

                  <h2>{each.name}</h2>

                  <p className="usa-description">
                    Gain access to world-class
                    faculty, cutting-edge research,
                    international networking,
                    internships, and globally
                    recognized degrees from one
                    of America’s leading universities.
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

export default USAUniversities