import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

function Projects({ language }) {
  const fr = language === "fr";

  const projects = [
    {
      number: "01",
      title: "SIRSHOES",
      category: "E-commerce / React",
      description: fr
        ? "Boutique en ligne de chaussures réalisée avec React."
        : "Online shoe store built with React.",
      image: "/images/sireshoes.png",
      link: "https://salahbenanane52-bot.github.io/sirshoes/#/",
    },
    {
      number: "02",
      title: "Chemises & Co",
      category: "E-commerce / HTML, CSS, JS",
      description: fr
        ? "Boutique en ligne de chemises pour homme, femme, bébé et enfant."
        : "Online shirt store for men, women, babies and kids.",
      image: "/images/chemiseco.png",
      link: "https://salahbenanane52-bot.github.io/My-project/", 
    },
  ];

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <p className="eyebrow">03 / {fr ? "PROJETS" : "PROJECTS"}</p>

        <h2 className="section-heading">
          {fr ? "Une sélection" : "Selected"}
          <br />
          <span>{fr ? "de mon travail." : "works."}</span>
        </h2>

        <div className="projects-list">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.number}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.12 }}
            >
              <div className="project-image">
                <img src={project.image} alt={project.title} />
              </div>

              <div className="project-info">
                <span className="project-number">{project.number}</span>

                <div>
                  <small>{project.category}</small>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Voir le projet ${project.title}`}
                >
                  <ArrowUpRight />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
