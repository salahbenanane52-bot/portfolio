
import { useState, useEffect } from "react";
import { Menu, X, Languages } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

function Navbar({ language, setLanguage }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [visible, setVisible] = useState(true);

  const links = [
    { id: "home", fr: "Accueil", en: "Home" },
    { id: "about", fr: "À propos", en: "About" },
    { id: "skills", fr: "Compétences", en: "Skills" },
    { id: "projects", fr: "Projets", en: "Projects" },
    {
      id: "certifications",
      fr: "Certificats",
      en: "Certificates",
    },
    { id: "contact", fr: "Contact", en: "Contact" },
  ];

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      setScrolled(currentScrollY > 40);

      if (currentScrollY <= 40) {
        setVisible(true);
      } else if (currentScrollY < lastScrollY) {
        setVisible(true);
      } else if (currentScrollY > lastScrollY) {
        setVisible(false);
        setMenuOpen(false);
      }

      lastScrollY = currentScrollY;

      const sections = links
        .map((link) => document.getElementById(link.id))
        .filter(Boolean);

      let current = "home";

      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= 160) {
          current = section.id;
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

  const closeMenu = () => setMenuOpen(false);

  return (
    <motion.header
      className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}
      initial={{ y: -100, opacity: 0 }}
      animate={{
        y: visible ? 0 : -110,
        opacity: visible ? 1 : 0,
      }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      style={{ pointerEvents: visible ? "auto" : "none" }}
    >
      <div className="nav-container">

        <a href="#home" className="logo" onClick={closeMenu}>
          SALAH<span>.</span>
        </a>

        <nav className="nav-links">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={active === link.id ? "active" : ""}
            >
              {language === "fr" ? link.fr : link.en}

              {active === link.id && (
                <motion.span
                  className="nav-active-line"
                  layoutId="nav-active-line"
                  transition={{
                    type: "spring",
                    stiffness: 380,
                    damping: 30,
                  }}
                />
              )}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="language-btn"
            onClick={() =>
              setLanguage(language === "fr" ? "en" : "fr")
            }
          >
            <Languages size={16} />
            {language.toUpperCase()}
          </button>

          <button
            className="menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            {links.map((link, index) => (
              <motion.a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => {
                  setActive(link.id);
                  closeMenu();
                }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.07 }}
              >
                {language === "fr" ? link.fr : link.en}
                {active === link.id && <span> —</span>}
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export default Navbar;
