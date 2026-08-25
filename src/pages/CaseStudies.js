import { motion } from "framer-motion";
import caseStudies from "../data/CaseStudies";
import CaseStudyCard from "../components/CaseStudyCard";

function CaseStudies() {
  return (
    <main className="ux-page">
      <section className="ux-page-hero">
        <div className="ux-page-container">
          <p className="section-eyebrow">UX DESIGN</p>

          <h1>
            Designing experiences
            <span>around people.</span>
          </h1>

          <p className="ux-page-description">
            A collection of UX case studies showing my process from research and
            problem definition to wireframes and final UI.
          </p>
        </div>
      </section>

      <section className="all-case-studies">
        <div className="ux-page-container">
          <div className="case-studies-grid">
            {caseStudies.map((caseStudy) => (
              <motion.div
                key={caseStudy.id}
                initial={{
                  opacity: 0,
                  y: 35,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                transition={{
                  duration: 0.6,
                  ease: "easeOut",
                }}
              >
                <CaseStudyCard caseStudy={caseStudy} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default CaseStudies;
