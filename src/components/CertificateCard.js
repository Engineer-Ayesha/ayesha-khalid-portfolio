const certificateImages = {
  "ux-design": require("../assets/images/certificates/UXDesignCertificate.png"),
  "frontend-development": require("../assets/images/certificates/FrontendDeveloperCertificate.png"),
  "ai-essentials": require("../assets/images/certificates/AIEssentialsCertficate.png"),
  "business-communication": require("../assets/images/certificates/BussinessCommunicationCertificate.png"),
  "communication-clarity": require("../assets/images/certificates/CommunicationClarityBadge.jpg"),
  "ai-essentials-badge": require("../assets/images/certificates/AIEssentialsBadge.png"),
};
function CertificateCard({ certificate }) {
  const image = certificateImages[certificate.id];

  return (
    <article className="certificate-card">

      <div className="certificate-image-wrapper">
        <img
          src={image}
          alt={certificate.title}
          className="certificate-image"
        />
      </div>

      <div className="certificate-content">
        <span className="certificate-type">
          {certificate.type}
        </span>

        <h3>{certificate.title}</h3>

        <p>{certificate.issuer}</p>
      </div>

    </article>
  );
}

export default CertificateCard;