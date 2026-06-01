import Navbar from '../../components/Navbar/Navbar'

import Footer from '../../components/Footer/Footer'

import './Blog.css'

import {
  FaArrowRight,
  FaClock,
} from 'react-icons/fa'

const blogs = [
  {
    id: 1,

    title:
      'Top Universities For MS In USA 2026',

    description:
      'Explore globally ranked universities, tuition fees, scholarships, and career opportunities for international students.',

    image:
      'https://images.pexels.com/photos/6147369/pexels-photo-6147369.jpeg',

    category: 'USA',

    readTime: '5 Min Read',
  },

  {
    id: 2,

    title:
      'Canada Student Visa Process Guide',

    description:
      'Step-by-step visa guidance, required documents, interview preparation, and application process.',

    image:
      'https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg',

    category: 'Canada',

    readTime: '7 Min Read',
  },

  {
    id: 3,

    title:
      'Best Scholarships For International Students',

    description:
      'Discover scholarships, grants, and financial aid programs for studying abroad.',

    image:
      'https://images.pexels.com/photos/1595391/pexels-photo-1595391.jpeg',

    category: 'Scholarships',

    readTime: '4 Min Read',
  },
]

const Blog = () => {
  return (
    <>
      <Navbar />

      <section className="modern-blog-page">
        {/* HERO */}

        <div className="modern-blog-hero">
          <div className="container">
            <div className="modern-blog-content">
              <span>
                AI POWERED EDUCATION INSIGHTS
              </span>

              <h1>
                Smart Study Abroad
                Resources & Global Updates
              </h1>

              <p>
                Stay updated with international
                education trends, visa updates,
                scholarships, career guidance,
                and AI-driven study abroad insights.
              </p>
            </div>
          </div>
        </div>

        {/* BLOG CARDS */}

        <div className="container">
          <div className="modern-blog-grid">
            {blogs.map(each => (
              <div
                className="modern-blog-card"
                key={each.id}
              >
                {/* IMAGE */}

                <div className="modern-blog-image">
                  <img
                    src={each.image}
                    alt={each.title}
                  />

                  <div className="blog-category">
                    {each.category}
                  </div>
                </div>

                {/* CONTENT */}

                <div className="modern-blog-card-content">
                  <div className="read-time">
                    <FaClock />

                    <span>
                      {each.readTime}
                    </span>
                  </div>

                  <h2>{each.title}</h2>

                  <p>
                    {each.description}
                  </p>

                  <button>
                    Explore Article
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

export default Blog