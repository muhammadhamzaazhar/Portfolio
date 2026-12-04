import { FiArrowRight, FiExternalLink, FiGithub } from "react-icons/fi";

import Reveal from "../reveal/reveal.component";
import { categoryLabels } from "../../utils/data";

const FeaturedProject = ({ project, onOpen }) => {
  return (
    <Reveal as="article" className="card featured">
      <button
        type="button"
        className="featured__media"
        onClick={() => onOpen(project)}
        aria-label={`Open the ${project.title} case study`}
      >
        <img src={project.image} alt="" loading="lazy" decoding="async" />
      </button>

      <div className="featured__body">
        <p className="featured__eyebrow">
          <span className="featured__pulse" aria-hidden="true" />
          Featured project · {categoryLabels[project.category]}
        </p>
        <h3 className="featured__title">{project.title}</h3>
        <p className="featured__summary">{project.summary}</p>

        {project.metrics && (
          <dl className="metrics">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="metrics__item">
                <dt>{metric.label}</dt>
                <dd>{metric.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <ul className="featured__tags">
          {project.tags.map((tag) => (
            <li key={tag} className="tag">
              {tag}
            </li>
          ))}
        </ul>

        <div className="featured__actions">
          <button type="button" className="btn btn--primary" onClick={() => onOpen(project)}>
            View Case Study <FiArrowRight />
          </button>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost"
            >
              Live <FiExternalLink />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="featured__icon"
              aria-label={`${project.title} source code`}
            >
              <FiGithub />
            </a>
          )}
        </div>
      </div>
    </Reveal>
  );
};

export default FeaturedProject;
