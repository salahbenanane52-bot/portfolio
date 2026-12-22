
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Code2,
  GraduationCap,
  Rocket,
} from "lucide-react";

function Hero({ language }) {
  const heroRef = useRef(null);
  const fr = language === "fr";

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-content > *",
        { y: 25, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
        }
      );

      gsap.fromTo(
        ".hero-profile-image",
        { y: 30, opacity: 0, scale: 0.94 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" id="home" ref={heroRef}>
      <div className="hero-glow"></div>

      <div className="hero-container">
        <div className="hero-content">
          <p className="hero-eyebrow">
            {fr ? "BONJOUR, JE SUIS" : "HELLO, I'M"}
          </p>

          <h1 className="hero-title">
            Salah
            <br />
            <span>Benanane.</span>
          </h1>

          <h2 className="hero-subtitle">
            <Code2 size={27} />
            {fr ? "Développement Digital" : "Digital Development"}
          </h2>

          <p className="hero-description">
            {fr
              ? "Étudiant à l'ISTA Roches Noires, passionné par le développement web et la création d'expériences digitales modernes."
              : "Digital Development student at ISTA Roches Noires, passionate about web development and creating modern digital experiences."}
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn">
              {fr ? "Découvrir mes projets" : "Explore my projects"}
              <ArrowUpRight size={18} />
            </a>

            <a
              href="/pdf/cv.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              <Download size={17} />
              {fr ? "Télécharger mon CV" : "Download my CV"}
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <Code2 />
              <strong>2</strong>
              <span>{fr ? "Projets réalisés" : "Projects"}</span>
            </div>

            <div>
              <GraduationCap />
              <strong>2+</strong>
              <span>{fr ? "Années d'études" : "Years of study"}</span>
            </div>

            <div>
              <Rocket />
              <strong>100%</strong>
              <span>{fr ? "Motivé" : "Motivated"}</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-photo-orbit"></div>

          <img
            src="/images/salah.png"
            alt="Salah Benanane"
            className="hero-profile-image"
          />

          <div className="hero-photo-tag">
            <span>01</span>
            {fr ? "DÉVELOPPEUR CRÉATIF" : "CREATIVE DEVELOPER"}
          </div>
        </div>

        <a href="#about" className="scroll-indicator">
          <span>
            {fr ? "Défiler pour découvrir" : "Scroll to discover"}
          </span>
          <ArrowDown size={16} />
        </a>
      </div>
    </section>
  );
}

export default Hero;
