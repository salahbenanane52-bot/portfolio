import { motion } from "motion/react";
import { ArrowUpRight, ExternalLink } from "lucide-react";

function Certifications({ language }) {
  const fr = language === "fr";
  const base = import.meta.env.BASE_URL;

  const certifications = [
    {
      number: "01",
      title: "Orange Digital Center AI Week",
      organization: "Orange Digital Center Maroc",
      date: "Nov 2026",
      category: fr ? "Intelligence Artificielle" : "Artificial Intelligence",
      image: `${base}images/Orange.jpeg`,
      link: `${base}pdf/orange.pdf`,
    },
    {
      number: "02",
      title: "Java Programming 1",
      organization: "Edraak / Arab Open University",
      date: "Sept 2026",
      category: fr ? "Programmation" : "Programming",
      image: `${base}images/idrak.jpeg`,
      link: `${base}pdf/idrak.pdf`,
    },
  ];

  return (
    <section id="certifications" className="section certifications">
      <div className="container">
        <p className="eyebrow">04 / CERTIFICATIONS</p>

        <h2 className="section-heading">
          {fr ? "Apprendre." : "Keep"}
          <br />
          <span>{fr ? "Évoluer constamment." : "Growing."}</span>
        </h2>

        <p className="certifications-description">
          {fr
            ? "Les certifications et formations qui témoignent de mon apprentissage et de mon évolution."
            : "Certifications and training programs that reflect my learning journey."}
        </p>

        <div className="certifications-grid">
          {certifications.map((cert, index) => (
            <motion.article
              className="certificate-card"
              key={cert.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
            >
              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="certificate-image-link"
              >
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="certificate-image"
                />
                <span className="certificate-view">
                  {fr ? "Voir le certificat" : "View certificate"}
                  <ArrowUpRight size={17} />
                </span>
              </a>

              <div className="certificate-info">
                <div className="certificate-top">
                  <span>{cert.category}</span>
                  <span>#{cert.number}</span>
                </div>

                <h3>{cert.title}</h3>

                <div className="certificate-meta">
                  <span>{cert.organization}</span>
                  <span>{cert.date}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="certifications-bottom">
          <span>
            {fr ? "TOUJOURS EN APPRENTISSAGE" : "ALWAYS LEARNING"}
          </span>
          <ExternalLink size={16} />
        </div>
      </div>
    </section>
  );
}

export default Certifications;
