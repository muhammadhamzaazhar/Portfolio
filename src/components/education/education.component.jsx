import { FiBookOpen } from "react-icons/fi";

import GlyphField from "../glyphField/glyphField.component";
import Reveal from "../reveal/reveal.component";
import SectionHeading from "../sectionHeading/sectionHeading.component";
import "./education.styles.scss";

const Education = ({ items }) => {
  if (!items?.length) return null;

  return (
    <section id="education" className="section education">
      <GlyphField side="split" />
      <div className="shell">
        <SectionHeading tag="Education" title="Education" />
        <div className="education__grid">
          {items.map((item, index) => (
            <Reveal
              as="article"
              key={`${item.degree}-${item.institution}`}
              delay={index * 0.08}
              className="card card--interactive edu-card"
            >
              <span className="edu-card__icon" aria-hidden="true">
                <FiBookOpen />
              </span>
              <h3 className="edu-card__degree">{item.degree}</h3>
              <p className="edu-card__school">{item.institution}</p>
              {item.details && <p className="edu-card__details">{item.details}</p>}
              <p className="edu-card__period">{item.period}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
