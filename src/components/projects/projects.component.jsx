import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiChevronDown, FiFilter } from "react-icons/fi";

import FeaturedProject from "./featuredProject.component";
import ProjectCard from "./projectCard.component";
import GlyphField from "../glyphField/glyphField.component";
import SectionHeading from "../sectionHeading/sectionHeading.component";
import { categories, projects } from "../../utils/data";
import "./projects.styles.scss";

const INITIAL_CARDS = 6;

const counts = categories.reduce((acc, category) => {
  acc[category.key] =
    category.key === "all"
      ? projects.length
      : projects.filter((project) => project.category === category.key).length;
  return acc;
}, {});

const Projects = ({ filter, onFilterChange, onOpen }) => {
  const [expanded, setExpanded] = useState(false);

  const filtered =
    filter === "all" ? projects : projects.filter((project) => project.category === filter);
  const featured = filtered.find((project) => project.featured);
  const rest = filtered.filter((project) => project !== featured);
  const visible = expanded ? rest : rest.slice(0, INITIAL_CARDS);

  const changeFilter = (key) => {
    setExpanded(false);
    onFilterChange(key);
  };

  const toggleExpanded = () => {
    if (expanded) {
      document.getElementById("projects")?.scrollIntoView({ block: "start" });
    }
    setExpanded((value) => !value);
  };

  return (
    <section id="projects" className="section projects">
      <GlyphField side="left" />
      <div className="shell">
        <SectionHeading
          tag="Projects"
          title="Selected work"
          subtitle="From production SaaS and research-grade deep learning to voice agents running real businesses. Open any project for the full case study."
        />

        <div className="filters" role="group" aria-label="Filter projects">
          <span className="filters__label">
            <FiFilter aria-hidden="true" /> filter
          </span>
          {categories.map((category) => (
            <button
              type="button"
              key={category.key}
              className={`filters__chip ${filter === category.key ? "is-active" : ""}`}
              aria-pressed={filter === category.key}
              onClick={() => changeFilter(category.key)}
            >
              {category.label}
              <span className="filters__count">{counts[category.key]}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {featured && <FeaturedProject project={featured} onOpen={onOpen} />}

            <div className="projects__grid">
              {visible.map((project, index) => (
                <ProjectCard key={project.id} project={project} onOpen={onOpen} index={index} />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {rest.length > INITIAL_CARDS && (
          <div className="projects__more">
            <button
              type="button"
              className={`btn btn--ghost ${expanded ? "is-expanded" : ""}`}
              onClick={toggleExpanded}
              aria-expanded={expanded}
            >
              {expanded ? "Show fewer projects" : `Show all ${filtered.length} projects`}
              <FiChevronDown />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
