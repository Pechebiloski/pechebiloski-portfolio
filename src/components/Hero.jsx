
import { Moon, Sparkles, Sun } from "lucide-react";
import profilePic from "../assets/images/profile-pic-1200.jpg";
import "../styles/hero.css";

export default function Hero({ theme, onToggleTheme }) {
  return (
    <section className="hero" id="home">
      <header className="hero-topbar">
        <a href="#home" className="hero-logo">
          PECHE<span>®</span>
        </a>

        <span className="hero-topbar-center">
          PERSONAL DEVELOPER PORTFOLIO
        </span>

        <div className="hero-topbar-actions">
          <span className="hero-status">
            <span className="status-dot" />
            OPEN TO OPPORTUNITIES
          </span>
          <button
            className="theme-toggle"
            type="button"
            aria-label={`Ativar tema ${theme === "light" ? "escuro" : "claro"}`}
            aria-pressed={theme === "dark"}
            onClick={onToggleTheme}
          >
            {theme === "light" ? (
              <Moon size={15} aria-hidden="true" />
            ) : (
              <Sun size={15} aria-hidden="true" />
            )}
            <span>{theme === "light" ? "DARK" : "LIGHT"}</span>
          </button>
        </div>
      </header>

      <div className="hero-content">
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <Sparkles size={16} />
            <span>HELLO, INTERNET!</span>
            <span className="hero-year">EST. 2026</span>
          </div>

          <h1 className="hero-title">
            <span className="title-line">PE</span>
            <span className="title-line title-accent">
              CHE<span className="title-star">✳</span>
            </span>
            <span className="title-outline">IN PROGRESS_</span>
          </h1>

          <div className="hero-description">
            <span className="description-index">01 / ABOUT ME</span>
            <p>
              Estudante de Ciência da Computação e desenvolvedora em
              construção. Explorando tecnologia, dados e experiências
              digitais através de projetos reais.
            </p>
          </div>

          <div className="hero-actions">
            <a href="#projects" className="hero-button">
              <span>EXPLORE PROJECTS</span>
              <span className="button-arrow">↗</span>
            </a>

            <a href="#about" className="hero-text-link">
              MORE ABOUT ME <span>↘</span>
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-label label-top">
            <span>FIG. 001</span>
            <span>THE HUMAN BEHIND THE CODE</span>
          </div>

          <div className="photo-frame">
            <div className="photo-tape" />

            <img
              src={profilePic}
              alt="Fotografia de Peche"
              className="profile-photo"
              width="1200"
              height="1200"
              fetchPriority="high"
            />

            <span className="photo-caption">that's me! ↗</span>
          </div>

          <span className="floating-sticker sticker-star">✳</span>

          <span className="floating-sticker sticker-2000">
            Y2K
            <br />
            ENERGY
          </span>

          <span className="floating-sticker sticker-code">
            {"<code />"}
          </span>

          <div className="visual-label label-bottom">
            <span>DESIGN × CODE × CURIOSITY</span>
            <span>01—26</span>
          </div>
        </div>
      </div>

      <footer className="hero-bottom">
        <span>SCROLL TO EXPLORE</span>
        <span className="bottom-line" />
        <span>BASED IN BRAZIL</span>
      </footer>
    </section>
  );
}
