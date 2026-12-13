import { ArrowUpRight, Mail } from "lucide-react";
import { contactEmail, creatorLinks } from "../data/profile";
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
          <div className="contact-link-groups">
            <section aria-labelledby="contact-email-title">
              <h3 className="contact-link-group-title" id="contact-email-title">
                Contato profissional
              </h3>
              <div className="contact-links">
                <a
                  className="contact-link"
                  href={`mailto:${contactEmail}`}
                >
                  {contactEmail} <Mail size={17} aria-hidden="true" />
                </a>
              </div>
            </section>
            <section aria-labelledby="professional-links-title">
              <h3 className="contact-link-group-title" id="professional-links-title">
                Perfis profissionais
              </h3>
              <nav className="contact-links" aria-label="Perfis profissionais">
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
            </section>
            <section aria-labelledby="creator-links-title">
              <h3 className="contact-link-group-title" id="creator-links-title">
                Conteúdo · Cafezinho Dev
              </h3>
              <nav className="contact-links" aria-label="Canais de conteúdo do Cafezinho Dev">
                {creatorLinks.map((link) => (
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
            </section>
          </div>
        </div>
        <footer className="page-footer">
          <span>PECHEBILOSKI / PORTFÓLIO PESSOAL</span>
          <span>FEITO COM CURIOSIDADE · BRASIL</span>
        </footer>
      </div>
    </section>
  );
}
