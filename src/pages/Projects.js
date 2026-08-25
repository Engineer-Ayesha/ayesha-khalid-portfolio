import { motion } from "framer-motion";
import projects from "../data/Projects";
import ProjectCard from "../components/ProjectCard";

function Projects() {
  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 35,
    },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <main className="projects-page">
      <section className="projects-hero">
        <div className="projects-page-container">
          <p className="section-eyebrow">MY WORK</p>

          <h1>
            Frontend projects
            <span>built with purpose.</span>
          </h1>

          <p className="projects-page-description">
            A collection of responsive web applications and digital experiences
            I have designed and developed.
          </p>
        </div>
      </section>

      <section className="all-projects">
        <div className="projects-page-container">
          <div className="projects-grid">
            {projects.map((project) => (
              <motion.div
                key={project.id}
                variants={cardVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Projects;
