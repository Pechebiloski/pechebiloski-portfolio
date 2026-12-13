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
