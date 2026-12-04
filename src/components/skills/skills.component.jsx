import GlyphField from "../glyphField/glyphField.component";
import Reveal from "../reveal/reveal.component";
import SectionHeading from "../sectionHeading/sectionHeading.component";
import { stackGroups } from "../../utils/data";
import "./skills.styles.scss";

const Skills = () => {
  return (
    <section id="stack" className="section stack">
      <GlyphField side="split" />
      <div className="shell">
        <SectionHeading
          tag="Tools & Stack"
          title="The toolkit"
          subtitle="Technologies I use to design, train, build and ship, from the browser to the GPU to the phone line."
        />

        <div className="stack__grid">
          {stackGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 0.08} className="stack__group">
              <h3 className="stack__title">
                <span className="stack__slash" aria-hidden="true">
                  {"//"}
                </span>
                {group.title}
                <span className="stack__count">{group.items.length}</span>
              </h3>
              <ul className="stack__list">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="stack__item"
                    style={item.color ? { "--brand": item.color } : undefined}
                  >
                    <span
                      className={`stack__icon ${item.wide ? "stack__icon--wide" : ""}`}
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                    <span className={item.wide ? "sr-only" : undefined}>{item.name}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
