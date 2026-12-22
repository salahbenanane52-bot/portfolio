import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

function Skills({ language }) {
  const fr = language === "fr";

  const groups = [
    {
      id: "frontend",
      title: "Frontend",
      skills: [
        {
          name: "HTML",
          logo: "html5",
          logoUrl:
            "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
          level: fr ? "Bonnes bases" : "Good basics",
        },
        {
          name: "CSS",
          logo: "css",
          logoUrl:
            "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
          level: fr ? "Bonnes bases" : "Good basics",
        },
        {
          name: "Bootstrap",
          logo: "bootstrap",
          logoUrl:
            "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
          level: fr ? "Pratique" : "Practicing",
        },
        {
          name: "JavaScript",
          logo: "javascript",
          level: fr ? "En apprentissage" : "Learning",
        },
        {
          name: "React",
          logo: "react",
          level: fr ? "En apprentissage" : "Learning",
        },
      ],
    },
    {
      id: "backend",
      title: "Backend",
      skills: [
        { name: "PHP", logo: "php", level: "Débutant" },
        {
          name: "Laravel",
          logo: "laravel",
          level: fr ? "En apprentissage" : "Learning",
        },
      ],
    },
    {
      id: "database",
      title: fr ? "Bases de données" : "Databases",
      skills: [
        {
          name: "MySQL",
          logo: "mysql",
          level: fr ? "Pratique" : "Practicing",
        },
        {
          name: "SQL",
          logo: "sqlite",
          logoUrl:
            "https://brandlogos.net/wp-content/uploads/2026/06/microsoft-sql-server-logo-512x523.png",
          level: fr ? "Pratique" : "Practicing",
        },
      ],
    },
    {
      id: "tools",
      title: fr ? "Outils" : "Tools",
      skills: [
        {
          name: "VS Code",
          logo: "vscode",
          logoUrl:
            "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
          level: fr ? "Utilisé régulièrement" : "Regular use",
        },
        {
          name: "Git",
          logo: "git",
          level: fr ? "Pratique" : "Practicing",
        },
        {
          name: "GitHub",
          logo: "github",
          level: fr ? "Pratique" : "Practicing",
        },
      ],
    },
  ];

  const [activeGroup, setActiveGroup] = useState("frontend");
  const [activeSkill, setActiveSkill] = useState("React");

  const selectedGroup = groups.find(
    (group) => group.id === activeGroup
  );

  const selectedSkill =
    selectedGroup.skills.find(
      (skill) => skill.name === activeSkill
    ) || selectedGroup.skills[0];

  const getLogoUrl = (skill) =>
    skill.logoUrl || `https://cdn.simpleicons.org/${skill.logo}`;

  const selectGroup = (group) => {
    setActiveGroup(group.id);
    setActiveSkill(group.skills[0].name);
  };

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <p className="eyebrow">
          02 / {fr ? "COMPÉTENCES" : "SKILLS"}
        </p>

        <h2 className="section-heading">
          {fr ? "Mon univers" : "My tech"}
          <br />
          <span>{fr ? "technologique." : "universe."}</span>
        </h2>

        <p className="skills-intro">
          {fr
            ? "Explorez les technologies et les outils que j'utilise."
            : "Explore the technologies and tools I use."}
        </p>

        <div className="tech-layout">
          <div className="tech-sidebar">
            <span className="tech-label">
              {fr ? "CATÉGORIES" : "CATEGORIES"}
            </span>

            {groups.map((group, index) => (
              <button
                key={group.id}
                className={`tech-tab ${
                  activeGroup === group.id ? "active" : ""
                }`}
                onClick={() => selectGroup(group)}
              >
                <span>0{index + 1}</span>
                {group.title}
                <span className="tech-tab-count">
                  {group.skills.length}
                </span>
              </button>
            ))}

            <div className="tech-sidebar-note">
              <span className="tech-live-dot"></span>
              {fr
                ? "EXPLORER LES TECHNOLOGIES"
                : "EXPLORE TECHNOLOGIES"}
            </div>
          </div>

          <div className="tech-stage">
            <div className="tech-stage-top">
              <span>INTERACTIVE TECH UNIVERSE</span>
              <span>2026</span>
            </div>

            <div className="tech-scene">
              <div className="tech-orbit orbit-a"></div>
              <div className="tech-orbit orbit-b"></div>
              <div className="tech-orbit orbit-c"></div>
              <div className="tech-core-glow"></div>

              <motion.div
                className="tech-core"
                animate={{ rotateY: [0, 360] }}
                transition={{
                  duration: 35,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                <div className="tech-core-inner">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={selectedSkill.name}
                      src={getLogoUrl(selectedSkill)}
                      alt={`${selectedSkill.name} logo`}
                      initial={{
                        opacity: 0,
                        scale: 0.5,
                        rotate: -20,
                      }}
                      animate={{
                        opacity: 1,
                        scale: 1,
                        rotate: 0,
                      }}
                      exit={{
                        opacity: 0,
                        scale: 0.5,
                        rotate: 20,
                      }}
                      transition={{ duration: 0.3 }}
                    />
                  </AnimatePresence>
                </div>
              </motion.div>

              <div className="tech-floating-cards">
                <AnimatePresence mode="wait">
                  {selectedGroup.skills.map((skill, index) => (
                    <motion.button
                      key={skill.name}
                      className={`tech-card ${
                        selectedSkill.name === skill.name
                          ? "chosen"
                          : ""
                      }`}
                      onMouseEnter={() =>
                        setActiveSkill(skill.name)
                      }
                      onFocus={() =>
                        setActiveSkill(skill.name)
                      }
                      onClick={() =>
                        setActiveSkill(skill.name)
                      }
                      initial={{
                        opacity: 0,
                        scale: 0.7,
                      }}
                      animate={{
                        opacity: 1,
                        scale: 1,
                        y: [
                          0,
                          index % 2 === 0 ? -7 : 7,
                          0,
                        ],
                      }}
                      exit={{
                        opacity: 0,
                        scale: 0.7,
                      }}
                      transition={{
                        opacity: { duration: 0.25 },
                        scale: { duration: 0.25 },
                        y: {
                          duration: 3 + index * 0.3,
                          repeat: Infinity,
                          ease: "easeInOut",
                        },
                      }}
                    >
                      <img
                        src={getLogoUrl(skill)}
                        alt=""
                      />
                      <span>{skill.name}</span>
                      <small>{skill.level}</small>
                    </motion.button>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            <div className="tech-stage-bottom">
              <span>
                {fr
                  ? "COMPÉTENCE SÉLECTIONNÉE"
                  : "SELECTED SKILL"}
              </span>
              <span>
                {selectedGroup.title} / {selectedSkill.name}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
