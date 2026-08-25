import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import digitalCareerImage from "../assets/images/caseStudies/DigitalCareerGuidance.png";
import foodDeliveryImage from "../assets/images/caseStudies/FoodDelivery.png";
import tutorBookingImage from "../assets/images/caseStudies/TutorBookingApp.png";
const caseStudyImages = {
  "digital-career-guidance": digitalCareerImage,
  "food-delivery-app": foodDeliveryImage,
  "tutor-booking-app": tutorBookingImage,
};
function CaseStudyCard({ caseStudy }) {
  return (
    <article className="case-study-card">
      <div className="case-study-image-wrapper">
        <img
          src={caseStudyImages[caseStudy.id]}
          alt={`${caseStudy.title} UX case study`}
          className="case-study-image"
        />
        <div className="case-study-overlay">
          <a
            href={caseStudy.live}
            target="_blank"
            rel="noopener noreferrer"
            className="case-study-view-btn"
          >
            View Case Study
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
      <div className="case-study-content">
        <span className="case-study-category">{caseStudy.category}</span>
        <h3>
          <Link to={`/case-studies/${caseStudy.id}`}>{caseStudy.title}</Link>
        </h3>
        <p>{caseStudy.description}</p>
        <div className="case-study-tags">
          {caseStudy.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
    </article>
  );
}
export default CaseStudyCard;
