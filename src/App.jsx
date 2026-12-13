
import { useLayoutEffect, useState } from "react";
import Hero from "./components/Hero.jsx";
import AboutSection from "./components/AboutSection";
import ProjectsSection from "./components/ProjectsSection";
import SkillsSection from "./components/SkillsSection";
import JourneySection from "./components/JourneySection";
import ContactSection from "./components/ContactSection";
import "./App.css";
import "./styles/portfolio.css";

function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme");

    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme;
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function toggleTheme() {
    const nextTheme = theme === "light" ? "dark" : "light";
    window.localStorage.setItem("portfolio-theme", nextTheme);
    setTheme(nextTheme);
  }

  return (
    <>
      <a className="skip-link" href="#about">
        Pular para o conteúdo
      </a>
      <main>
        <Hero theme={theme} onToggleTheme={toggleTheme} />
        <div className="portfolio-page">
          <AboutSection />
          <ProjectsSection />
          <SkillsSection />
          <JourneySection />
          <ContactSection />
        </div>
      </main>
    </>
  );
}

export default App;
