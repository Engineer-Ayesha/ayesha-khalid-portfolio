import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, ArrowRight } from "lucide-react";
import caseStudies from "../data/CaseStudies";

import digitalCareerImage from "../assets/images/caseStudies/DigitalCareerGuidance.png";
import foodDeliveryImage from "../assets/images/caseStudies/FoodDelivery.png";
import tutorBookingImage from "../assets/images/caseStudies/TutorBookingApp.png";

function CaseStudyDetails() {
  const { id } = useParams();

  const caseStudyImages = {
    "digital-career-guidance": digitalCareerImage,
    "food-delivery-app": foodDeliveryImage,
    "tutor-booking-app": tutorBookingImage,
  };

  const caseStudy = caseStudies.find((item) => item.id === id);

  const currentIndex = caseStudies.findIndex((item) => item.id === id);

  const previousCaseStudy =
    currentIndex > 0 ? caseStudies[currentIndex - 1] : null;

  const nextCaseStudy =
    currentIndex < caseStudies.length - 1
      ? caseStudies[currentIndex + 1]
      : null;

  if (!caseStudy) {
    return (
      <main className="case-study-details-page">
        <div className="case-study-details-container">
          <p className="section-eyebrow">CASE STUDY NOT FOUND</p>

          <h1>
            This case study
            <span>doesn't exist.</span>
          </h1>

          <Link
            to="/ux-case-studies"
            className="case-study-details-back"
          >
            <ArrowLeft size={18} />
            Back to Case Studies
          </Link>
        </div>
      </main>
    );
  }

  const image = caseStudyImages[caseStudy.id];

  return (
    <main className="case-study-details-page">
      <section className="case-study-details-hero">
        <div className="case-study-details-container">

          <Link
            to="/ux-case-studies"
            className="case-study-details-back"
          >
            <ArrowLeft size={17} />
            Back to Case Studies
          </Link>

          <p className="section-eyebrow">
            {caseStudy.category}
          </p>

          <h1>{caseStudy.title}</h1>

          {/* CASE STUDY IMAGE */}
          <div className="case-study-details-image-wrapper">
            <img
              src={image}
              alt={`${caseStudy.title} UX case study preview`}
              className="case-study-details-image"
            />
          </div>

          {/* LONG DESCRIPTION */}
          <div className="case-study-details-long-description">
            <p>{caseStudy.longDescription}</p>
          </div>

          {/* TAGS */}
          <div className="case-study-details-tags">
            {caseStudy.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>

          {/* ACTIONS */}
          <div className="case-study-details-actions">

            <a
              href={caseStudy.live}
              target="_blank"
              rel="noopener noreferrer"
              className="case-study-details-live"
            >
              View Case Study
              <ArrowUpRight size={18} />
            </a>

            <a
              href={caseStudy.github}
              target="_blank"
              rel="noopener noreferrer"
              className="case-study-details-github"
            >
              View GitHub
            </a>

          </div>

        </div>
      </section>

      {/* PREVIOUS / NEXT */}
      <div className="case-study-details-navigation">

        {previousCaseStudy ? (
          <Link
            to={`/case-studies/${previousCaseStudy.id}`}
            className="case-study-nav-link"
          >
            <span>
              <ArrowLeft size={16} />
              Previous Case Study
            </span>

            <strong>{previousCaseStudy.title}</strong>
          </Link>
        ) : (
          <div />
        )}

        {nextCaseStudy ? (
          <Link
            to={`/case-studies/${nextCaseStudy.id}`}
            className="case-study-nav-link case-study-nav-next"
          >
            <span>
              Next Case Study
              <ArrowRight size={16} />
            </span>

            <strong>{nextCaseStudy.title}</strong>
          </Link>
        ) : (
          <div />
        )}

      </div>
    </main>
  );
}

export default CaseStudyDetails;