import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, ArrowRight } from "lucide-react";
import projects from "../data/Projects";
import taskPilotImage from "../assets/images/projects/TaskPilotAI.png";
import shopSphereImage from "../assets/images/projects/ShopSphere.png";
import iNoteBookImage from "../assets/images/projects/iNoteBook.png";
import apexCifyImage from "../assets/images/projects/ApexcifyTechnologys.png";
import currencyConverterImage from "../assets/images/projects/CurrencyConverter.png";
import todoAppImage from "../assets/images/projects/ToDoApp.png";
function ProjectDetails() {
  const { id } = useParams();

  const project = projects.find((item) => item.id === id);
  const currentIndex = projects.findIndex((item) => item.id === id);

  const previousProject = currentIndex > 0 ? projects[currentIndex - 1] : null;

  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;
  const projectImages = {
    "taskpilot-ai": taskPilotImage,
    shopsphere: shopSphereImage,
    inotebook: iNoteBookImage,
    "apexcify-technologies": apexCifyImage,
    "currency-converter": currencyConverterImage,
    "todo-list": todoAppImage,
  };

  const image = projectImages[project.id];

  if (!project) {
    return (
      <main className="project-details-page">
        <div className="project-details-container">
          <p className="section-eyebrow">PROJECT NOT FOUND</p>

          <h1>
            This project
            <span>doesn't exist.</span>
          </h1>

          <Link to="/projects" className="project-details-back">
            <ArrowLeft size={18} />
            Back to Projects
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="project-details-page">
      <section className="project-details-hero">
        <div className="project-details-container">
          <Link to="/projects" className="project-details-back">
            <ArrowLeft size={17} />
            Back to Projects
          </Link>

          <p className="section-eyebrow">{project.category}</p>

          <h1>{project.title}</h1>
          <div className="project-details-image-wrapper">
            <img
              src={image}
              alt={`${project.title} project preview`}
              className="project-details-image"
            />
          </div>

          <div className="project-details-long-description">
            <p>{project.longDescription}</p>
          </div>

          <div className="project-details-actions">
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="project-details-live"
            >
              View Live Project
              <ArrowUpRight size={18} />
            </a>

            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-details-github"
            >
              View GitHub
            </a>
          </div>

          <div className="project-details-technologies">
            {project.technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
        </div>
      </section>
      <div className="project-details-navigation">
        {previousProject ? (
          <Link
            to={`/projects/${previousProject.id}`}
            className="project-nav-link project-nav-prev"
          >
            <span>
              <ArrowLeft size={16} />
              Previous Project
            </span>

            <strong>{previousProject.title}</strong>
          </Link>
        ) : (
          <div />
        )}

        {nextProject ? (
          <Link
            to={`/projects/${nextProject.id}`}
            className="project-nav-link project-nav-next"
          >
            <span>
              Next Project
              <ArrowRight size={16} />
            </span>

            <strong>{nextProject.title}</strong>
          </Link>
        ) : (
          <div />
        )}
      </div>
    </main>
  );
}

export default ProjectDetails;
