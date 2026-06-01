import Navbar from '../../components/Navbar/Navbar'

import Footer from '../../components/Footer/Footer'

import './Events.css'

import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaArrowRight,
} from 'react-icons/fa'

const events = [
  {
    id: 1,

    title: 'Global Education Fair 2026',

    date: '15 Sept 2026',

    location: 'Hyderabad, India',

    image:
      'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg',

    description:
      'Meet international university representatives, explore admission opportunities, scholarships, visa guidance, and career pathways.',
  },

  {
    id: 2,

    title: 'Scholarship & Visa Webinar',

    date: '28 Sept 2026',

    location: 'Online Event',

    image:
      'https://images.pexels.com/photos/1184572/pexels-photo-1184572.jpeg',

    description:
      'Learn scholarship strategies, visa interview preparation, financial planning, and admission timelines for studying abroad.',
  },

  {
    id: 3,

    title: 'AI Career Opportunities Summit',

    date: '12 Oct 2026',

    location: 'Bangalore, India',

    image:
      'https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg',

    description:
      'Explore future AI careers, international internships, tech programs, and emerging opportunities for global students.',
  },
]

const Events = () => {
  return (
    <>
      <Navbar />

      <section className="events-page">
        {/* HERO */}

        <div className="events-hero">
          <div className="container">
            <div className="events-hero-content">
              <span>
                GLOBAL EDUCATION EVENTS
              </span>

              <h1>
                Join International Education
                Events & Career Summits
              </h1>

              <p>
                Connect with top universities,
                industry experts, counselors,
                and scholarship mentors through
                exclusive study abroad events.
              </p>
            </div>
          </div>
        </div>

        {/* EVENTS SECTION */}

        <div className="container">
          <div className="events-wrapper">
            {events.map(each => (
              <div
                className="event-card"
                key={each.id}
              >
                {/* IMAGE */}

                <div className="event-image">
                  <img
                    src={each.image}
                    alt={each.title}
                  />
                </div>

                {/* CONTENT */}

                <div className="event-content">
                  <div className="event-top">
                    <div className="event-date">
                      <FaCalendarAlt />

                      <span>
                        {each.date}
                      </span>
                    </div>

                    <div className="event-location">
                      <FaMapMarkerAlt />

                      <span>
                        {each.location}
                      </span>
                    </div>
                  </div>

                  <h2>{each.title}</h2>

                  <p>
                    {each.description}
                  </p>

                  <button>
                    Register Now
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

export default Events