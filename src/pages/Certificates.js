import { motion } from "framer-motion";
import certificates from "../data/Certificates";
import CertificateCard from "../components/CertificateCard";

function Certificates() {
  return (
    <main className="certificates-page">

      <section className="certificates-hero">
        <div className="certificates-page-container">

          <p className="section-eyebrow">
            CREDENTIALS
          </p>

          <h1>
            Certificates &
            <span>achievements.</span>
          </h1>

          <p className="certificates-page-description">
            A collection of certifications and professional achievements
            that reflect my continuous learning and growth.
          </p>

        </div>
      </section>

      <section className="all-certificates">
        <div className="certificates-page-container">

          <div className="certificates-grid">

            {certificates.map((certificate) => (
              <motion.div
                key={certificate.id}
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
                <CertificateCard
                  certificate={certificate}
                />
              </motion.div>
            ))}

          </div>

        </div>
      </section>

    </main>
  );
}

export default Certificates;