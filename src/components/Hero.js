import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import profileImage from "../assets/images/profile/profileimage.png";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.p
            className="hero-eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            FRONTEND DEVELOPER <span>×</span> UX DESIGNER
          </motion.p>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            I design & build
            <span>digital experiences.</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
          >
            I create modern, responsive and user-focused digital
            experiences that combine clean development with thoughtful UX.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            <a href="#work" className="hero-btn primary-btn">
              View My Work
              <ArrowUpRight size={19} />
            </a>

            <a href="/contact" className="hero-btn secondary-btn">
              Let's Work Together
            </a>
          </motion.div>

          <motion.a
            href="#work"
            className="hero-scroll"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
          >
            <span>Scroll to explore</span>
            <ArrowDown size={17} />
          </motion.a>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.9, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
        >
          <div className="hero-image-wrapper">
            <img
              src={profileImage}
              alt="Ayesha Khalid - Frontend Developer and UX Designer"
              className="hero-profile-image"
            />
          </div>

          <div className="hero-orb orb-one"></div>
          <div className="hero-orb orb-two"></div>

          <motion.div
            className="hero-card hero-card-small"
            animate={{ y: [0, -12, 0], rotate: [8, 5, 8] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <span>CODE</span>
            <span>&lt;/&gt;</span>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;