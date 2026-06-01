import Navbar from '../../components/Navbar/Navbar'

import Footer from '../../components/Footer/Footer'

import './CanadaUniversities.css'

import {
  FaMapMarkerAlt,
  FaGraduationCap,
  FaArrowRight,
} from 'react-icons/fa'

const universities = [
  {
    id: 1,
    name: 'University of Toronto',
    location: 'Toronto, Canada',

    image:
      'https://images.pexels.com/photos/207684/pexels-photo-207684.jpeg',

    ranking: '#1 In Canada',
  },

  {
    id: 2,
    name: 'McGill University',
    location: 'Montreal, Canada',

    image:
      'https://images.pexels.com/photos/1595391/pexels-photo-1595391.jpeg',

    ranking: 'Top Research University',
  },

  {
    id: 3,
    name: 'University of British Columbia',
    location: 'Vancouver, Canada',

    image:
      'https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg',

    ranking: 'Global Excellence',
  },
]

const CanadaUniversities = () => {
  return (
    <>
      <Navbar />

      <section className="canada-universities-page">
        {/* HERO */}

        <div className="universities-hero">
          <div className="container">
            <div className="universities-hero-content">
              <span>
                TOP CANADIAN UNIVERSITIES
              </span>

              <h1>
                Build Your Future With
                Canada’s Best Universities
              </h1>

              <p>
                Explore globally recognized universities
                in Canada offering world-class education,
                innovation-driven learning, research
                opportunities, and excellent career growth.
              </p>
            </div>
          </div>
        </div>

        {/* UNIVERSITIES */}

        <div className="container">
          <div className="universities-wrapper">
            {universities.map(each => (
              <div
                className="modern-university-card"
                key={each.id}
              >
                {/* IMAGE */}

                <div className="card-image">
                  <img
                    src={each.image}
                    alt={each.name}
                  />

                  <div className="ranking-badge">
                    {each.ranking}
                  </div>
                </div>

                {/* CONTENT */}

                <div className="card-content">
                  <div className="card-top">
                    <FaGraduationCap />

                    <span>
                      International Admissions
                    </span>
                  </div>

                  <h2>{each.name}</h2>

                  <div className="location">
                    <FaMapMarkerAlt />

                    <p>{each.location}</p>
                  </div>

                  <p className="description">
                    Study in one of Canada's leading
                    universities with globally recognized
                    degrees, cutting-edge research,
                    scholarship opportunities, and
                    industry-focused education.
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

export default CanadaUniversities