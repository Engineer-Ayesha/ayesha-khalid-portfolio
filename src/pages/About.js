import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import profileImage from "../assets/images/profile/profileimage.png";

function About() {
  return (
    <main className="about-page">

      <section className="about-hero">
        <div className="about-container">

          <div className="about-hero-grid">

            <motion.div
              className="about-hero-content"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <p className="section-eyebrow">
                ABOUT ME
              </p>

              <h1>
                I build digital experiences
                <span>with purpose.</span>
              </h1>

              <p className="about-intro">
                I'm Ayesha, a Frontend Developer and UX Designer passionate
                about creating digital experiences that are visually engaging,
                responsive and easy to use.
              </p>
            </motion.div>

            <motion.div
              className="about-visual"
              initial={{ opacity: 0, scale: 0.9, x: 40 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{
                delay: 0.25,
                duration: 0.9,
                ease: "easeOut",
              }}
            >

              <div className="about-image-wrapper">
                <img
                  src={profileImage}
                  alt="Ayesha Khalid"
                  className="about-profile-image"
                />
              </div>

              <div className="about-floating-card about-card-frontend">
                <span>FRONTEND</span>
                <strong>&lt;/&gt;</strong>
              </div>

              <div className="about-floating-card about-card-ux">
                <span>UX DESIGN</span>
                <strong>
                  <Sparkles size={18} />
                </strong>
              </div>

            </motion.div>

          </div>

        </div>
      </section>

      <section className="about-story">
        <div className="about-container">

          <div className="about-story-grid">

            <div className="about-story-heading">
              <p className="section-eyebrow">
                MY APPROACH
              </p>

              <h2>
                Design thinking meets
                <span>clean development.</span>
              </h2>
            </div>

            <div className="about-story-content">
              <p>
                I enjoy working at the intersection of design and
                development. My UX background helps me understand users
                and their needs, while my frontend skills allow me to
                turn those ideas into functional digital products.
              </p>

              <p>
                I focus on clean interfaces, responsive layouts,
                meaningful interactions and experiences that feel
                intuitive from the first interaction.
              </p>
            </div>

          </div>

        </div>
      </section>

    </main>
  );
}

export default About;