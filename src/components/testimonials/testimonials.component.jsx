import { FaQuoteLeft } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";

import SectionHeading from "../sectionHeading/sectionHeading.component";
import Reveal from "../reveal/reveal.component";
import { testimonials } from "../../utils/data";
import "./testimonials.styles.scss";

const initials = (name) =>
  name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const TestimonialCard = ({ testimonial, onOpenProject, duplicate }) => (
  <figure className="quote-card" aria-hidden={duplicate || undefined}>
    <FaQuoteLeft className="quote-card__icon" aria-hidden="true" />
    <blockquote className="quote-card__text">{testimonial.quote}</blockquote>
    <figcaption className="quote-card__footer">
      <span className="quote-card__avatar" aria-hidden="true">
        {initials(testimonial.name)}
      </span>
      <span className="quote-card__person">
        <strong>{testimonial.name}</strong>
        <span>{testimonial.role}</span>
      </span>
    </figcaption>
    <button
      type="button"
      className="quote-card__project"
      onClick={() => onOpenProject(testimonial.projectId)}
      tabIndex={duplicate ? -1 : undefined}
    >
      {testimonial.projectTitle} <FiArrowUpRight />
    </button>
  </figure>
);

const Testimonials = ({ onOpenProject }) => {
  const half = Math.ceil(testimonials.length / 2);
  const rows = [testimonials.slice(0, half), testimonials.slice(half)];

  return (
    <section id="testimonials" className="section testimonials">
      <div className="shell">
        <SectionHeading
          tag="Testimonials"
          title="What clients say"
          subtitle="Feedback from the teams running the automations and voice agents I've built. Hover to pause, or open a card's project for the full case study."
        />
      </div>

      <Reveal className="testimonials__rows" amount={0.1}>
        {rows.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className={`marquee ${rowIndex % 2 === 1 ? "marquee--reverse" : ""}`}
          >
            <div className="marquee__track">
              {[...row, ...row].map((testimonial, index) => (
                <TestimonialCard
                  key={`${testimonial.projectId}-${index}`}
                  testimonial={testimonial}
                  onOpenProject={onOpenProject}
                  duplicate={index >= row.length}
                />
              ))}
            </div>
          </div>
        ))}
      </Reveal>
    </section>
  );
};

export default Testimonials;
