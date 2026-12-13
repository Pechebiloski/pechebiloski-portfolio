import { ArrowUpRight } from "lucide-react";
import { professionalLinks } from "../data/projects";
export default function ContactSection() {
  return (
    <section className="portfolio-section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="section-inner">
        <div className="contact-panel">
          <div>
            <p className="section-kicker">05 / CONTATO</p>
            <h2 className="section-title" id="contact-title">
              Vamos trocar <em>ideias?</em>
            </h2>
          </div>
          <nav className="contact-links" aria-label="Links profissionais">
            {professionalLinks.map((link) => (
              <a
                className="contact-link"
                href={link.href}
                key={link.href}
                target="_blank"
                rel="noreferrer"
              >
                {link.label} <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>
        <footer className="page-footer">
          <span>PECHEBILOSKI / PORTFÓLIO PESSOAL</span>
          <span>FEITO COM CURIOSIDADE · BRASIL</span>
        </footer>
      </div>
    </section>
  );
}
