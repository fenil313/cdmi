// src/components/CdmiHeader.jsx - ALL DROPDOWNS WITH PROPS & CONFIG
import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../cdmi.css';
import logo from '../images/creative-logo-blue.svg';

// ===== CONFIG OBJECT WITH ALL PROPS =====
const NAV_CONFIG = {
  cities: [
    { id: 1, name: 'Surat', address: 'CDMI, Surat Main Branch' },
    { id: 2, name: 'Ahmedabad', address: 'CDMI, Ahmedabad Branch' },
    { id: 3, name: 'Vadodara', address: 'CDMI, Vadodara Branch' },
    { id: 4, name: 'Rajkot', address: 'CDMI, Rajkot Branch' }
  ],
  courseCategories: [
    {
      title: "Data Science & AI",
      icon: "bi-cpu",
      courses: ["Data Science Course", "Machine Learning", "Artificial Intelligence", "Deep Learning", "Data Analytics"]
    },
    {
      title: "Web Development",
      icon: "bi-code-slash",
      courses: ["Full Stack Web Development", "Frontend Development", "Backend Development", "MERN Stack", "MEAN Stack"]
    },
    {
      title: "Mobile & Game Dev",
      icon: "bi-phone",
      courses: ["Mobile App Development", "Android Development", "iOS Development", "Game Development", "AR/VR Game Development"]
    },
    {
      title: "Design & Multimedia",
      icon: "bi-palette",
      courses: ["UI/UX Design", "Graphic Design", "Video Editing", "Animation", "Web Design"]
    }
  ],
  activities: [
    { link: "/gallery", icon: "bi-images", label: "Gallery" },
    { link: "/events", icon: "bi-calendar-event", label: "Events" }
  ],
  knownUs: [
    { link: "/about", icon: "bi-info-circle", label: "About Us" },
    { link: "/success", icon: "bi-trophy", label: "Success Story" },
    { link: "/faculty", icon: "bi-people", label: "Our Faculty" },
    { divider: true },
    { link: "/placement-partners", icon: "bi-handshake", label: "Placement Partners" }
  ],
  studentLogin: [
    { link: "/student-login", icon: "bi-person-circle", label: "Student Login" },
    { link: "/showcase", icon: "bi-display", label: "Showcase" }
  ]
};

const CdmiHeader = () => {
  const [selectedCity, setSelectedCity] = useState('Surat');
  const [showCityDropdown, setShowCityDropdown] = useState(false);

  // ===== 1. COURSES DROPDOWN COMPONENT (Props) =====
  const CoursesDropdown = ({ config }) => (
    <li className="nav-item dropdown cdmi-mega-menu">
      <a className="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">Courses</a>
      <div className="dropdown-menu courses-mega-menu p-4">
        <div className="container-fluid">
          <div className="row">
            {config.courseCategories.map((category, index) => (
              <div className="col-lg-3 col-md-6 mb-4" key={index}>
                <h6 className="category-title mb-3">
                  <i className={`bi ${category.icon} me-2`}></i>{category.title}
                </h6>
                <div className="category-courses">
                  {category.courses.map((course, courseIndex) => (
                    <a key={courseIndex} 
                       href={`/courses/${course.toLowerCase().replace(/ /g, '-')}`} 
                       className="d-block py-2 text-decoration-none course-link">
                      <i className="bi bi-arrow-right-short me-2"></i>{course}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </li>
  );

  // ===== 2. ACTIVITIES DROPDOWN COMPONENT (Props) =====
  const ActivitiesDropdown = ({ config }) => (
    <li className="nav-item dropdown">
      <a className="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">Activities</a>
      <div className="dropdown-menu">
        {config.activities.map((activity, index) => (
          <a key={index} className="dropdown-item" href={activity.link}>
            <i className={`bi ${activity.icon} me-2`}></i>{activity.label}
          </a>
        ))}
      </div>
    </li>
  );

  // ===== 3. KNOWN US DROPDOWN COMPONENT (Props) =====
  const KnownUsDropdown = ({ config }) => (
    <li className="nav-item dropdown">
      <a className="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">Known Us</a>
      <div className="dropdown-menu">
        {config.knownUs.map((item, index) => {
          if (item.divider) return <div key={index} className="dropdown-divider"></div>;
          return (
            <a key={index} className="dropdown-item" href={item.link}>
              <i className={`bi ${item.icon} me-2`}></i>{item.label}
            </a>
          );
        })}
      </div>
    </li>
  );

  // ===== 4. STUDENT LOGIN DROPDOWN COMPONENT (Props) =====
  const StudentLoginDropdown = ({ config }) => (
    <li className="nav-item dropdown">
      <a className="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">Student Login</a>
      <div className="dropdown-menu">
        {config.studentLogin.map((item, index) => (
          <a key={index} className="dropdown-item" href={item.link}>
            <i className={`bi ${item.icon} me-2`}></i>{item.label}
          </a>
        ))}
      </div>
    </li>
  );

  return (
    <>
      {/* ===== TOP INFO BAR ===== */}
      <div className="top-info-bar">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center py-2">
            <div className="d-flex align-items-center">
              <div className="me-4">
                <i className="bi bi-envelope me-1"></i><span>info@cdmi.in</span>
              </div>
              <div className="me-4">
                <i className="bi bi-telephone me-1"></i><span>+91 98765 43210</span>
              </div>
              <div>
                <i className="bi bi-clock me-1"></i><span>Mon-Sat: 9:00AM - 6:00PM</span>
              </div>
            </div>

            <div className="d-flex align-items-center">
              {/* City Selector */}
              <div className="city-selector me-4 position-relative">
                <button 
                  className="btn-city-selector d-flex align-items-center"
                  onClick={() => setShowCityDropdown(!showCityDropdown)}
                  onBlur={() => setTimeout(() => setShowCityDropdown(false), 200)}
                >
                  <i className="bi bi-geo-alt me-2"></i>
                  <span className="city-name">{selectedCity}</span>
                  <i className="bi bi-chevron-down ms-2"></i>
                </button>
                
                {showCityDropdown && (
                  <div className="city-dropdown">
                    <div className="city-dropdown-header">
                      <i className="bi bi-geo-alt me-2"></i>Select Your City
                    </div>
                    <div className="city-list">
                      {NAV_CONFIG.cities.map(city => (
                        <div 
                          key={city.id}
                          className={`city-item ${selectedCity === city.name ? 'active' : ''}`}
                          onClick={() => {
                            setSelectedCity(city.name);
                            setShowCityDropdown(false);
                          }}
                          onMouseDown={(e) => e.preventDefault()}
                        >
                          <div className="city-item-name">{city.name}</div>
                          <div className="city-item-address">{city.address}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              <div className="social-icons">
                <a href="#" className="me-2"><i className="bi bi-facebook"></i></a>
                <a href="#" className="me-2"><i className="bi bi-twitter-x"></i></a>
                <a href="#" className="me-2"><i className="bi bi-instagram"></i></a>
                <a href="#" className="me-2"><i className="bi bi-linkedin"></i></a>
                <a href="#"><i className="bi bi-youtube"></i></a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <nav className="navbar navbar-expand-lg main-navbar">
        <div className="container">
          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarMain"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <a className="navbar-brand" href="/">
            <img src={logo} alt="CDMI Logo" height="50" className="me-2" />
          </a>

          <div className="collapse navbar-collapse" id="navbarMain">
            <ul className="navbar-nav mx-auto">
              <li className="nav-item">
                <a className="nav-link active" href="/">Home</a>
              </li>
              
              <CoursesDropdown config={NAV_CONFIG} />
              <ActivitiesDropdown config={NAV_CONFIG} />
              
              <li className="nav-item">
                <a className="nav-link" href="/blog">Blog</a>
              </li>
              
              <KnownUsDropdown config={NAV_CONFIG} />
              
              <li className="nav-item">
                <a className="nav-link" href="/placements">Placements</a>
              </li>
              
              <li className="nav-item">
                <a className="nav-link" href="/contact">Get In Touch</a>
              </li>
              
              <StudentLoginDropdown config={NAV_CONFIG} />
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default CdmiHeader;
