import { ArrowUpRight } from "lucide-react";
import studyOc from "../assets/images/study_oc-750.png";
import walkingOc from "../assets/images/walking_oc-750.png";
import { studyRepositories } from "../data/projects";
import { journeyItems } from "../data/profile";
import SectionHeading from "./SectionHeading";

export default function JourneySection() {
  return (
    <section className="portfolio-section journey-section" id="journey" aria-labelledby="journey-title">
      <div className="section-inner">
        <div className="illustrated-heading">
          <SectionHeading
            index="04"
            label="Formação e comunidade"
            title="Uma trajetória"
            accent="em construção."
            id="journey-title"
          />
          <img
            className="section-illustration section-illustration--walking"
            src={walkingOc}
            alt=""
            width="598"
            height="750"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="journey-grid">
          {journeyItems.map((item) => (
            <article className="journey-item" key={item.label}>
              <span className="journey-label">{item.label}</span>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
        <div className="study-block">
          <div className="study-block-heading">
            <div>
              <span className="journey-label">ESTUDOS & COMUNIDADE</span>
              <h3>Projetos de estudo</h3>
              <p>Repositórios e práticas de estudo em backend, desafios de código e projetos.</p>
            </div>
            <img
              className="study-illustration"
              src={studyOc}
              alt=""
              width="750"
              height="658"
              loading="lazy"
              decoding="async"
            />
          </div>
          <nav className="study-links" aria-label="Repositórios complementares de estudo">
            {studyRepositories.map((repository) => (
              <a
                className="study-link"
                href={repository.href}
                key={repository.href}
                target="_blank"
                rel="noreferrer"
              >
                <span className="study-link-label">Repositório de estudo</span>
                <span className="study-link-title">
                  {repository.title} <ArrowUpRight size={16} aria-hidden="true" />
                </span>
                <span className="study-link-label">{repository.description}</span>
              </a>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
