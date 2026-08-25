import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import projects from "../data/Projects";
import ProjectCard from "../components/ProjectCard";
import Skills from "../components/Skills";
import { motion } from "framer-motion";
import caseStudies from "../data/CaseStudies";
import CaseStudyCard from "../components/CaseStudyCard";
import certificates from "../data/Certificates";
import CertificateCard from "../components/CertificateCard";
function Home() {
  const featuredProjects = projects.slice(0, 3);
  const featuredCertificates = certificates.slice(0, 3);
  return (
    <>
      <Hero />

      <main>
        <section className="featured-projects" id="work">
          <div className="section-container">
            <div className="section-heading">
              <p className="section-eyebrow">FEATURED WORK</p>

              <h2>
                Selected projects
                <span>I've built.</span>
              </h2>

              <p>
                A selection of frontend projects showcasing my development
                skills, creativity and attention to detail.
              </p>
            </div>

            <div className="projects-grid">
              {featuredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.15,
                    ease: "easeOut",
                  }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        <Skills />
        <section className="featured-case-studies">
          <div className="section-container">
            <div className="section-heading">
              <p className="section-eyebrow">UX DESIGN</p>

              <h2>
                Featured UX
                <span>case studies.</span>
              </h2>

              <p>
                Selected UX projects showing my approach to research, problem
                solving and interface design.
              </p>
            </div>

            <div className="case-studies-grid">
              {caseStudies.map((caseStudy, index) => (
                <motion.div
                  key={caseStudy.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.15,
                    ease: "easeOut",
                  }}
                >
                  <CaseStudyCard caseStudy={caseStudy} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        <section className="certificates-preview">
          <div className="section-container">
            <div className="section-heading">
              <p className="section-eyebrow">ACHIEVEMENTS</p>

              <h2>
                Certificates &<span>badges.</span>
              </h2>

              <p>
                Certifications and achievements that support my design,
                development and professional skills.
              </p>
            </div>

            <div className="certificates-grid">
              {featuredCertificates.map((certificate, index) => (
                <motion.div
                  key={certificate.id}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.15,
                    ease: "easeOut",
                  }}
                >
                  <CertificateCard certificate={certificate} />
                </motion.div>
              ))}
            </div>
            <div className="certificates-view-all">
              <Link to="/certificates">
                View All Certificates
                <span>→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default Home;
