import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiExternalLink, FiFileText, FiGithub, FiX } from "react-icons/fi";
import { FaQuoteLeft } from "react-icons/fa";

import useBodyLock from "../../hooks/useBodyLock";
import { categoryLabels } from "../../utils/data";
import "./projectModal.styles.scss";

const EASE = [0.22, 1, 0.36, 1];

const toParagraphs = (description) => {
  if (!description) return [];
  if (Array.isArray(description)) return description;
  return description.split(
    /(?<=[.!?])\s+(?=(?:We built|We designed|The result|Guardrails are|Every week)\b)/
  );
};

const ProjectModal = ({ project, onClose }) => {
  const closeRef = useRef(null);
  useBodyLock(Boolean(project));

  useEffect(() => {
    if (!project) return undefined;
    const previouslyFocused = document.activeElement;
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <motion.div
            className="modal__panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ duration: 0.4, ease: EASE }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={closeRef}
              type="button"
              className="modal__close"
              onClick={onClose}
              aria-label="Close project details"
            >
              <FiX />
            </button>

            <div className="modal__media">
              <img src={project.cover || project.image} alt="" />
            </div>

            <div className="modal__body">
              <p className="modal__eyebrow">{categoryLabels[project.category]}</p>
              <h2 id="modal-title" className="modal__title">
                {project.title}
              </h2>

              <ul className="modal__tags">
                {project.tags.map((tag) => (
                  <li key={tag} className="tag">
                    {tag}
                  </li>
                ))}
              </ul>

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

              {(project.live || project.github || project.doc) && (
                <div className="modal__links">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--primary"
                    >
                      Live demo <FiExternalLink />
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--ghost"
                    >
                      <FiGithub /> Source code
                    </a>
                  )}
                  {project.doc && (
                    <a
                      href={project.doc}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--ghost"
                    >
                      <FiFileText /> Documentation
                    </a>
                  )}
                </div>
              )}

              <div className="modal__description">
                {toParagraphs(project.description || project.summary).map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>

              {project.testimonial && (
                <figure className="modal__quote">
                  <FaQuoteLeft className="modal__quote-icon" aria-hidden="true" />
                  <blockquote>{project.testimonial.quote}</blockquote>
                  <figcaption>
                    <strong>{project.testimonial.name}</strong>
                    <span>{project.testimonial.role}</span>
                  </figcaption>
                </figure>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
