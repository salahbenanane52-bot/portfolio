import { motion } from "motion/react";
import { ArrowUpRight, Mail, Phone } from "lucide-react";

function Contact({ language }) {
  const fr = language === "fr";

  return (
    <motion.section
      id="contact"
      className="section contact"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="container">
        <p className="eyebrow">04 / CONTACT</p>

        <h2 className="contact-title">
          {fr ? "Un projet en tête ?" : "Have a project in mind?"}
          <br />
          <span>{fr ? "Parlons-en." : "Let's talk."}</span>
        </h2>

        <p className="contact-description">
          {fr
            ? "Je suis ouvert aux opportunités de stage et aux collaborations."
            : "I am open to internship opportunities and collaborations."}
        </p>

        <div
          className="contact-links"
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "16px",
          }}
        >
          <a
            className="contact-email"
            href="https://mail.google.com/mail/?view=cm&fs=1&to=salahbenanane52@gmail.com"
            target="_blank"
            rel="noreferrer"
          >
            <Mail size={20} />
            salahbenanane52@gmail.com
            <ArrowUpRight />
          </a>

          <a className="contact-email" href="tel:+212715391748">
            <Phone size={20} />
            +212 7 15 39 17 48
            <ArrowUpRight />
          </a>
        </div>

        <div className="contact-socials">
          <a
            href="https://www.linkedin.com/in/salah-benanane-4415b632b/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BThwssnEGSPOKqG70bi%2Bl4g%3D%3D"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn <ArrowUpRight size={15} />
          </a>
          <a
            href="https://github.com/salahbenanane52-bot"
            target="_blank"
            rel="noreferrer"
          >
            GitHub <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </motion.section>
  );
}

export default Contact;
