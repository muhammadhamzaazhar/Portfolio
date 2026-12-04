import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

import ProjectLinks from "./projectLinks.component";
import { categoryLabels } from "../../utils/data";

const EASE = [0.22, 1, 0.36, 1];

const ProjectCard = ({ project, onOpen, index }) => {
  return (
    <motion.article
      className={`card card--interactive project-card project-card--${project.category}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: EASE }}
    >
      <div className="project-card__media">
        <img src={project.image} alt="" loading="lazy" decoding="async" />
        <span className="project-card__badge">{categoryLabels[project.category]}</span>
      </div>

      <div className="project-card__body">
        <h3 className="project-card__title">
          <button type="button" onClick={() => onOpen(project)}>
            {project.title}
          </button>
        </h3>
        <p className="project-card__summary">{project.summary}</p>

        <ul className="project-card__tags">
          {project.tags.slice(0, 3).map((tag) => (
            <li key={tag} className="tag">
              {tag}
            </li>
          ))}
        </ul>

        <div className="project-card__footer">
          <span className="project-card__details" aria-hidden="true">
            Details <FiArrowUpRight />
          </span>
          <ProjectLinks project={project} className="project-card__links" />
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
