import { ArrowUpRight } from "lucide-react";
import { studyInterests, practicedSkills } from "../data/profile";
import SectionHeading from "./SectionHeading";

export default function SkillsSection() {
  return (
    <section className="portfolio-section skills-section" id="skills" aria-labelledby="skills-title">
      <div className="section-inner">
        <SectionHeading
          index="03"
          label="Prática e curiosidade"
          title="O que já"
          accent="estou explorando."
          id="skills-title"
        />
        <div className="skills-grid">
          {practicedSkills.map((skill) => (
            <article className="skill-group" key={skill.index}>
              <p className="eyebrow">{skill.index}</p>
              <h3>{skill.title}</h3>
              <p>{skill.detail}</p>
              {skill.references && (
                <div className="skill-references">
                  <p className="eyebrow">Referências pendentes de validação</p>
                  <ul className="skill-reference-list">
                    {skill.references.map((reference) => (
                      <li key={reference.href}>
                        <a
                          href={reference.href}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {reference.title}
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          ))}
          <article className="skill-group">
            <p className="eyebrow">06 / INTERESSES EM ESTUDO</p>
            <h3>Próximos caminhos</h3>
            <p>{studyInterests.join(" · ")}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
