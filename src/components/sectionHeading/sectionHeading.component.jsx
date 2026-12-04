import Reveal from "../reveal/reveal.component";
import "./sectionHeading.styles.scss";

const SectionHeading = ({ tag, title, subtitle, align = "left" }) => {
  return (
    <Reveal className={`section-heading section-heading--${align}`}>
      <p className="section-heading__tag">
        <span aria-hidden="true">&lt;</span> {tag} <span aria-hidden="true">/&gt;</span>
        <span className="section-heading__cursor" aria-hidden="true">
          _
        </span>
      </p>
      {title && <h2 className="section-heading__title">{title}</h2>}
      {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
    </Reveal>
  );
};

export default SectionHeading;
