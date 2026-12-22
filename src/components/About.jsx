
import { motion } from "motion/react";

function About({ language }) {
  const fr = language === "fr";

  const details = [
    {
      number: "01",
      label: fr ? "FORMATION" : "EDUCATION",
      title: "Développement Digital",
      subtitle: "ISTA Roches Noires",
    },
    {
      number: "02",
      label: fr ? "OBJECTIF" : "OBJECTIVE",
      title: fr ? "Développeur Web" : "Web Developer",
      subtitle: fr ? "Stage professionnel" : "Internship",
    },
  ];

  return (
    <section id="about" className="section about">
      <div className="container">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {fr ? "01 / À PROPOS" : "01 / ABOUT"}
        </motion.p>

        <div className="about-grid">
          <div className="about-heading-wrap">
            <motion.h2
              className="section-heading about-heading"
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {fr ? "Curieux de nature." : "Curious by nature."}
              <br />
              <span>
                {fr ? "Créatif par passion." : "Creative by passion."}
              </span>
            </motion.h2>

            <motion.div
              className="about-decorative-line"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.3 }}
            />
          </div>

          <div className="about-text">
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
            >
              {fr
                ? "Je suis étudiant en Développement Digital à l'ISTA Roches Noires. Je m'intéresse au développement web et à la création d'applications modernes."
                : "I am a Digital Development student at ISTA Roches Noires, interested in web development and building modern applications."}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              {fr
                ? "J'aime apprendre de nouvelles technologies, résoudre des problèmes et transformer des idées en projets concrets. Mon objectif est de développer mes compétences au sein d'une équipe professionnelle."
                : "I enjoy learning new technologies, solving problems and turning ideas into real projects. My goal is to grow my skills within a professional team."}
            </motion.p>

            <div className="about-details">
              {details.map((item, index) => (
                <motion.div
                  className="about-detail"
                  key={item.number}
                  initial={{ opacity: 0, x: 35 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.8,
                    delay: 0.4 + index * 0.2,
                  }}
                >
                  <span className="about-detail-number">
                    {item.number}
                  </span>

                  <div className="about-detail-content">
                    <small>{item.label}</small>
                    <strong>{item.title}</strong>
                    <span>{item.subtitle}</span>
                  </div>

                  
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
