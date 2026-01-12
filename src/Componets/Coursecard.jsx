import React from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';

const CourseCard = ({
  title,
  description,
  duration,
  price,
  image,
  category,
  rating,
  instructor,
  link,
  features = []
}) => {
  return (
    <div className="course-card">
      <div className="course-image">
        <img src={image} alt={title} />
        <div className="course-category">{category}</div>
      </div>
      <div className="course-content">
        <h5>{title}</h5>
        <p>{description}</p>
        <div className="course-meta">
          <span>{duration}</span>
          <span>₹{price}</span>
          {rating && <span>{rating}/5</span>}
        </div>
        {instructor && <div className="instructor">By {instructor}</div>}
        <ul className="course-features">
          {features.map((feature, index) => (
            <li key={index}><i className="bi bi-check"></i> {feature}</li>
          ))}
        </ul>
        <Link to={link} className="btn btn-primary">Enroll Now</Link>
      </div>
    </div>
  );
};

CourseCard.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
  duration: PropTypes.string,
  price: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  image: PropTypes.string,
  category: PropTypes.string,
  rating: PropTypes.number,
  instructor: PropTypes.string,
  link: PropTypes.string,
  features: PropTypes.arrayOf(PropTypes.string)
};

export default CourseCard;
