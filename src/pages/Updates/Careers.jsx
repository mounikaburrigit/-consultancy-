import Navbar from '../../components/Navbar/Navbar'

import Footer from '../../components/Footer/Footer'

import './Careers.css'

import {
  FaBriefcase,
  FaMapMarkerAlt,
  FaArrowRight,
  FaClock,
} from 'react-icons/fa'

const careers = [
  {
    id: 1,

    role: 'Student Success Counselor',

    location: 'Hyderabad, India',

    type: 'Full Time',

    image:
      'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg',

    description:
      'Guide students in selecting the right universities, courses, scholarships, and international education pathways.',
  },

  {
    id: 2,

    role: 'Visa Documentation Executive',

    location: 'Bangalore, India',

    type: 'Hybrid',

    image:
      'https://images.pexels.com/photos/1181359/pexels-photo-1181359.jpeg',

    description:
      'Assist students with visa applications, documentation, interview preparation, and compliance processes.',
  },

  {
    id: 3,

    role: 'International Admissions Advisor',

    location: 'Remote',

    type: 'Remote',

    image:
      'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg',

    description:
      'Support international admissions, university partnerships, application reviews, and student onboarding.',
  },
]

const Careers = () => {
  return (
    <>
      <Navbar />

      <section className="careers-page">
        {/* HERO */}

        <div className="careers-hero">
          <div className="container">
            <div className="careers-hero-content">
              <span>
                JOIN OUR TEAM
              </span>

              <h1>
                Build Your Career In
                Global Education
              </h1>

              <p>
                Become part of a fast-growing
                international education consultancy
                helping students achieve their
                global academic dreams.
              </p>
            </div>
          </div>
        </div>

        {/* CAREERS GRID */}

        <div className="container">
          <div className="careers-grid">
            {careers.map(each => (
              <div
                className="career-card"
                key={each.id}
              >
                {/* IMAGE */}

                <div className="career-image">
                  <img
                    src={each.image}
                    alt={each.role}
                  />
                </div>

                {/* CONTENT */}

                <div className="career-content">
                  <div className="career-top">
                    <div className="job-type">
                      <FaClock />

                      <span>
                        {each.type}
                      </span>
                    </div>

                    <div className="job-location">
                      <FaMapMarkerAlt />

                      <span>
                        {each.location}
                      </span>
                    </div>
                  </div>

                  <h2>{each.role}</h2>

                  <p>
                    {each.description}
                  </p>

                  <button>
                    Apply Position
                    <FaArrowRight />
                  </button>
                </div>

                {/* ICON */}

                <div className="career-icon">
                  <FaBriefcase />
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

export default Careers