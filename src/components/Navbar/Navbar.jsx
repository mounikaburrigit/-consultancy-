import "./Navbar.css";

import { Link } from "react-router-dom";

import {
  FaChevronDown,
  FaBars,
  FaTimes,
} from "react-icons/fa";

import { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const [studyOpen, setStudyOpen] = useState(false);

  const [universityOpen, setUniversityOpen] =
    useState(false);

  const [updateOpen, setUpdateOpen] =
    useState(false);

  return (
    <nav className="navbar">
      <div className="container nav-content">
        {/* LOGO */}

        <Link to="/" className="logo">
          EduVoyage
        </Link>

        {/* DESKTOP MENU */}

        <ul className="nav-links">
          <li>
            <Link to="/">Home</Link>
          </li>

          <li>
            <Link to="/about">About</Link>
          </li>

          {/* DESKTOP DROPDOWNS */}

          <li className="dropdown">
            <span>
              Study Abroad
              <FaChevronDown />
            </span>

            <div className="dropdown-menu">
              <Link to="/usa">
                Study In USA
              </Link>

              <Link to="/canada">
                Study In Canada
              </Link>

              <Link to="/uk">
                Study In UK
              </Link>

              <Link to="/australia">
                Study In Australia
              </Link>
            </div>
          </li>

          <li className="dropdown">
            <span>
              Universities
              <FaChevronDown />
            </span>

            <div className="dropdown-menu">
              <Link to="/usa-universities">
                USA Universities
              </Link>

              <Link to="/canada-universities">
                Canada Universities
              </Link>

              <Link to="/uk-universities">
                UK Universities
              </Link>
            </div>
          </li>

          <li className="dropdown">
            <span>
              Updates
              <FaChevronDown />
            </span>

            <div className="dropdown-menu">
              <Link to="/blog">
                Blog
              </Link>

              <Link to="/events">
                Events
              </Link>

              <Link to="/careers">
                Careers
              </Link>
            </div>
          </li>

          <li>
            <Link to="/contact">
              Contact
            </Link>
          </li>
        </ul>

        {/* APPLY BUTTON */}

        <Link
          to="/contact"
          className="desktop-btn"
        >
          <button className="apply-btn">
            Apply Now
          </button>
        </Link>

        {/* MOBILE ICON */}

        <div
          className="mobile-menu-icon"
          onClick={() =>
            setMenuOpen(!menuOpen)
          }
        >
          {menuOpen ? (
            <FaTimes />
          ) : (
            <FaBars />
          )}
        </div>
      </div>

      {/* MOBILE MENU */}

      <div
        className={`mobile-menu ${
          menuOpen ? "active" : ""
        }`}
      >
        <Link to="/">Home</Link>

        <Link to="/about">About</Link>

        {/* STUDY DROPDOWN */}

        <div className="mobile-dropdown">
          <div
            className="mobile-dropdown-header"
            onClick={() =>
              setStudyOpen(!studyOpen)
            }
          >
            <span>Study Abroad</span>

            <FaChevronDown />
          </div>

          {studyOpen && (
            <div className="mobile-dropdown-content">
              <Link to="/usa">
                Study In USA
              </Link>

              <Link to="/canada">
                Study In Canada
              </Link>

              <Link to="/uk">
                Study In UK
              </Link>

              <Link to="/australia">
                Study In Australia
              </Link>
            </div>
          )}
        </div>

        {/* UNIVERSITIES */}

        <div className="mobile-dropdown">
          <div
            className="mobile-dropdown-header"
            onClick={() =>
              setUniversityOpen(
                !universityOpen
              )
            }
          >
            <span>Universities</span>

            <FaChevronDown />
          </div>

          {universityOpen && (
            <div className="mobile-dropdown-content">
              <Link to="/usa-universities">
                USA Universities
              </Link>

              <Link to="/canada-universities">
                Canada Universities
              </Link>

              <Link to="/uk-universities">
                UK Universities
              </Link>
            </div>
          )}
        </div>

        {/* UPDATES */}

        <div className="mobile-dropdown">
          <div
            className="mobile-dropdown-header"
            onClick={() =>
              setUpdateOpen(!updateOpen)
            }
          >
            <span>Updates</span>

            <FaChevronDown />
          </div>

          {updateOpen && (
            <div className="mobile-dropdown-content">
              <Link to="/blog">
                Blog
              </Link>

              <Link to="/events">
                Events
              </Link>

              <Link to="/careers">
                Careers
              </Link>
            </div>
          )}
        </div>

        <Link to="/contact">
          Contact
        </Link>

        <Link to="/contact">
          <button className="mobile-btn">
            Apply Now
          </button>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;