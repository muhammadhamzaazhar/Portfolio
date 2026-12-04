import { useState } from "react";

import GlyphField from "../glyphField/glyphField.component";
import Reveal from "../reveal/reveal.component";
import SectionHeading from "../sectionHeading/sectionHeading.component";
import "./experience.styles.scss";

const LONG_TEXT = 320;

const TimelineItem = ({ item, side, index }) => {
  const [expanded, setExpanded] = useState(false);
  const isLong = (item.description || "").length > LONG_TEXT;

  return (
    <Reveal as="li" className={`timeline__item timeline__item--${side}`} delay={index * 0.05}>
      <span className="timeline__dot" aria-hidden="true" />
      <article className="card card--interactive timeline__card">
        <p className="timeline__period">
          {item.period}
          {item.type && <span className="timeline__type">{item.type}</span>}
        </p>
        <h3 className="timeline__company">{item.company}</h3>
        <p className="timeline__role">
          {item.role}
          {item.location && <span className="timeline__location"> · {item.location}</span>}
        </p>
        {item.description && (
          <p className={`timeline__text ${isLong && !expanded ? "is-clamped" : ""}`}>
            {item.description}
          </p>
        )}
        {isLong && (
          <button
            type="button"
            className="timeline__more"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
          >
            {expanded ? "show less" : "read more"}
          </button>
        )}
        {item.highlights?.length > 0 && (
          <ul className="timeline__highlights">
            {item.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        )}
        {item.tags?.length > 0 && (
          <ul className="timeline__tags">
            {item.tags.map((tag) => (
              <li key={tag} className="tag">
                {tag}
              </li>
            ))}
          </ul>
        )}
      </article>
    </Reveal>
  );
};

const Experience = ({ items }) => {
  if (!items?.length) return null;

  return (
    <section id="experience" className="section experience">
      <GlyphField side="left" />
      <div className="shell">
        <SectionHeading tag="Experience" title="Where I've worked" />
        <ol className="timeline">
          {items.map((item, index) => (
            <TimelineItem
              key={`${item.company}-${item.period}`}
              item={item}
              index={index}
              side={index % 2 === 0 ? "right" : "left"}
            />
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
