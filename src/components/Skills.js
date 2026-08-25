import {
  Code2,
  Palette,
  Layout,
  Smartphone,
  GitBranch,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
const skills = [
  {
    icon: Code2,
    title: "Frontend Development",
    description: "HTML, CSS, JavaScript, React and responsive web development.",
  },
  {
    icon: Palette,
    title: "UI / UX Design",
    description:
      "User-centered interfaces, wireframes and high-fidelity designs.",
  },
  {
    icon: Layout,
    title: "Responsive Design",
    description:
      "Interfaces that work smoothly across desktop, tablet and mobile.",
  },
  {
    icon: Smartphone,
    title: "Modern Interfaces",
    description:
      "Clean, interactive and visually engaging digital experiences.",
  },
  {
    icon: GitBranch,
    title: "Git & GitHub",
    description: "Version control, repositories and deployment workflows.",
  },
  {
    icon: Sparkles,
    title: "Creative Problem Solving",
    description:
      "Combining design thinking with development to solve user problems.",
  },
];
function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="section-container">
        <div className="section-heading">
          <p className="section-eyebrow">WHAT I DO</p>
          <h2>
            Skills that bring
            <span>ideas to life.</span>
          </h2>
          <p>
            I combine frontend development and UX design to create digital
            experiences that are functional, intuitive and engaging.
          </p>
        </div>
        <div className="skills-grid">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                className="skill-card"
                key={skill.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: "easeOut",
                }}
              >
                <div className="skill-icon">
                  <Icon size={24} />
                </div>
                <h3>{skill.title}</h3>
                <p>{skill.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
export default Skills;
