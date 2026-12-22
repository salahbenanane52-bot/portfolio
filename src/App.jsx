
import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BottomDock from "./components/BottomDock";

import "./index.css";

function App() {
  const [language, setLanguage] = useState("fr");

  return (
    <div className="app">
      <Navbar
        language={language}
        setLanguage={setLanguage}
      />

      <main>
        <Hero language={language} />
        <About language={language} />
        <Skills language={language} />
        <Projects language={language} />
        <Certifications language={language} />
        <Contact language={language} />
      </main>

      <Footer language={language} />
      <BottomDock language={language} />
    </div>
  );
}

export default App;
