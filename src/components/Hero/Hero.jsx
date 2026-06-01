import "./Hero.css";

import { motion } from "framer-motion";

import { FaGraduationCap, FaGlobe, FaUniversity } from "react-icons/fa";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-blur blur-one"></div>

      <div className="hero-blur blur-two"></div>

      <div className="container hero-content">
        {/* LEFT */}

        <motion.div
          className="hero-left"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-badge">
            <FaGlobe />

            <span>Trusted Global Education Consultancy</span>
          </div>

          <h1>
            Start Your
            <span> Global Education </span>
            Journey With Confidence
          </h1>

          <p>
            Get expert guidance for MS abroad admissions, scholarships, student
            visas, SOP assistance, and top universities.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">Apply Now</button>

            <button className="secondary-btn">Explore Universities</button>
          </div>

          {/* STATS */}

          <div className="hero-stats">
            <div className="stat-card">
              <h2>10K+</h2>

              <p>Students Guided</p>
            </div>

            <div className="stat-card">
              <h2>20+</h2>

              <p>Countries</p>
            </div>

            <div className="stat-card">
              <h2>500+</h2>

              <p>Universities</p>
            </div>
          </div>
        </motion.div>

        {/* RIGHT IMAGE */}

        <motion.div
          className="hero-right"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="hero-image-wrapper">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
              alt="study abroad"
            />

            {/* FLOATING CARD 1 */}

            <motion.div
              className="floating-card card-one"
              animate={{
                y: [0, -15, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
            >
              <FaUniversity />

              <div>
                <h4>Top Universities</h4>

                <p>500+ Partner Universities</p>
              </div>
            </motion.div>

            {/* FLOATING CARD 2 */}

            <motion.div
              className="floating-card card-two"
              animate={{
                y: [0, 15, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
            >
              <FaGraduationCap />

              <div>
                <h4>Scholarships</h4>

                <p>Merit & Financial Support</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
