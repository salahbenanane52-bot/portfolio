
function Footer({ language }) {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <a href="#home" className="logo">
          SALAH<span>.</span>
        </a>

        <p>
          © {new Date().getFullYear()} Salah.
          {language === "fr"
            ? " Tous droits réservés."
            : " All rights reserved."}
        </p>

        <a href="#home" className="back-top">
          ↑
        </a>
      </div>
    </footer>
  );
}

export default Footer;
