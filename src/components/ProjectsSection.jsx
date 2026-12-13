import { ArrowUpRight } from "lucide-react";
import writingOc from "../assets/images/writing_oc-750.png";
import { projects } from "../data/projects";
import SectionHeading from "./SectionHeading";

function ProjectCard({ project }) {
  const projectImages =
    project.images?.length > 0
      ? project.images
      : project.image
        ? [
            {
              src: project.image,
              alt: project.imageAlt,
              label: project.imageLabel,
              width: project.imageWidth,
              height: project.imageHeight,
            },
          ]
        : [];

  return (
    <article className="project-card">
      {projectImages.length > 0 && (
        <div
          className={`project-image-wrap${projectImages.length > 1 ? " project-image-wrap--multiple" : ""}`}
        >
          {projectImages.map((image) => (
            <figure className="project-gallery-item" key={image.src}>
              <img
                className="project-image"
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                loading="lazy"
                decoding="async"
              />
              {image.label && (
                <figcaption className="project-image-label">
                  {image.label}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      )}
      <div className="project-content">
        <div className="project-meta">
          <span className="project-number">{project.number} / 04</span>
          <span className="project-category">{project.category}</span>
        </div>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-summary">{project.summary}</p>
        <ul className="project-tags" aria-label={`Tecnologias de ${project.title}`}>
          {project.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
        <div className="project-links">
          {project.links.map((link) => (
            <a
              className="text-link"
              href={link.href}
              key={link.href}
              target="_blank"
              rel="noreferrer"
            >
              {link.label} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  return (
    <section className="portfolio-section projects-section" id="projects" aria-labelledby="projects-title">
      <div className="section-inner">
        <div className="illustrated-heading">
          <SectionHeading
            index="02"
            label="Projetos feitos por mim"
            title="Feito para"
            accent="aprender fazendo."
            id="projects-title"
          />
          <img
            className="section-illustration section-illustration--writing"
            src={writingOc}
            alt=""
            width="750"
            height="728"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="project-list">
          {projects.map((project) => (
            <ProjectCard project={project} key={project.number} />
          ))}
        </div>
      </div>
    </section>
  );
}
