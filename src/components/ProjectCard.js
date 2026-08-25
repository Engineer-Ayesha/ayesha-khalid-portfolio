import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import taskPilotImage from "../assets/images/projects/TaskPilotAI.png";
import shopSphereImage from "../assets/images/projects/ShopSphere.png";
import iNoteBookImage from "../assets/images/projects/iNoteBook.png";
import apexCifyImage from "../assets/images/projects/ApexcifyTechnologys.png";
import currencyConverterImage from "../assets/images/projects/CurrencyConverter.png";
import todoAppImage from "../assets/images/projects/ToDoApp.png";
const projectImages = {
  "taskpilot-ai": taskPilotImage,
  shopsphere: shopSphereImage,
  inotebook: iNoteBookImage,
  "apexcify-technologies": apexCifyImage,
  "currency-converter": currencyConverterImage,
  "todo-list": todoAppImage,
};

function ProjectCard({ project }) {
  const image = projectImages[project.id];

  return (
    <article className="project-card">
      <div className="project-image-wrapper">
        <img
          src={image}
          alt={`${project.title} project preview`}
          className="project-image"
        />

        <div className="project-overlay">
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="project-icon-btn"
            aria-label={`View ${project.title} live project`}
          >
            <ArrowUpRight size={20} />

            <span className="project-tooltip">View Live Project</span>
          </a>
        </div>
      </div>

      <div className="project-content">
        <div className="project-top">
          <span className="project-category">{project.category}</span>

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="project-github"
            aria-label={`View ${project.title} on GitHub`}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.85 10.91.58.11.79-.25.79-.55v-2.01c-3.2.7-3.88-1.36-3.88-1.36-.53-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.69 1.25 3.35.95.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.04.77 2.1v3.11c0 .3.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"
              />
            </svg>

            <span>GitHub</span>
          </a>
        </div>

        <h3>
          <Link to={`/projects/${project.id}`} className="project-title-link">
            {project.title}
          </Link>
        </h3>

        <p>{project.description}</p>

        <div className="project-technologies">
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
