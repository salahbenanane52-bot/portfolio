
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  Home,
  User,
  Code,
  Folder,
  Award,
  Mail,
} from "lucide-react";

function BottomDock({ language }) {
  const [active, setActive] = useState("home");

  const links = [
    {
      id: "home",
      label: language === "fr" ? "Accueil" : "Home",
      icon: Home,
    },
    {
      id: "about",
      label: language === "fr" ? "À propos" : "About",
      icon: User,
    },
    {
      id: "skills",
      label: language === "fr" ? "Compétences" : "Skills",
      icon: Code,
    },
    {
      id: "projects",
      label: language === "fr" ? "Projets" : "Projects",
      icon: Folder,
    },
    {
      id: "certifications",
      label: language === "fr" ? "Certificats" : "Certificates",
      icon: Award,
    },
    {
      id: "contact",
      label: "Contact",
      icon: Mail,
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      let current = "home";

      links.forEach((link) => {
        const section = document.getElementById(link.id);

        if (
          section &&
          section.getBoundingClientRect().top <= 180
        ) {
          current = link.id;
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="dock-wrapper">
      <nav
        className="bottom-dock"
        aria-label="Section navigation"
      >
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = active === link.id;

          return (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`dock-item ${
                isActive ? "dock-active" : ""
              }`}
              aria-label={link.label}
              title={link.label}
              onClick={() => setActive(link.id)}
            >
              {isActive && (
                <motion.span
                  layoutId="dock-indicator"
                  className="dock-indicator"
                  transition={{
                    type: "spring",
                    stiffness: 350,
                    damping: 28,
                  }}
                />
              )}

              <motion.span
                className="dock-icon"
                whileHover={{ y: -5, scale: 1.12 }}
                whileTap={{ scale: 0.9 }}
              >
                <Icon size={21} strokeWidth={1.8} />
              </motion.span>

              <span className="dock-label">
                {link.label}
              </span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}

export default BottomDock;
