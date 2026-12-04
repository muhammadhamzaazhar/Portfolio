import { FiArrowRight, FiGlobe, FiMapPin, FiMail } from "react-icons/fi";

import GlyphField from "../glyphField/glyphField.component";
import Reveal from "../reveal/reveal.component";
import SectionHeading from "../sectionHeading/sectionHeading.component";
import { profile, projects, services } from "../../utils/data";
import "./about.styles.scss";

const projectCount = (category) =>
  projects.filter((project) => project.category === category).length;

const About = ({ onSelectCategory }) => {
  return (
    <section id="about" className="section about">
      <GlyphField side="right" />
      <div className="shell">
        <SectionHeading
          tag="What I do"
          title={
            <>
              Web apps, AI models and <span className="gradient-text">agents that do real work.</span>
            </>
          }
          subtitle="I work across the whole lifecycle: designing the product, training the model, wiring up the automation and shipping it to production."
        />

        <div className="about__grid">
          {services.map((service, index) => (
            <Reveal
              as="article"
              key={service.title}
              delay={index * 0.1}
              className="card card--interactive service"
            >
              <div className="service__top">
                <span className="service__icon">{service.icon}</span>
                <span className="service__index">0{index + 1}</span>
              </div>
              <h3 className="service__title">{service.title}</h3>
              <p className="service__text">{service.description}</p>
              <ul className="service__tools">
                {service.tools.map((tool) => (
                  <li key={tool} className="tag">
                    {tool}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="service__link"
                onClick={() => onSelectCategory(service.category)}
              >
                View {projectCount(service.category)} projects <FiArrowRight />
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal as="ul" className="about__facts" delay={0.15}>
          <li>
            <FiMapPin /> Based in {profile.location}
          </li>
          <li>
            <FiGlobe /> Clients across the US, Europe &amp; Australia
          </li>
          <li>
            <FiMail />
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </li>
        </Reveal>
      </div>
    </section>
  );
};

export default About;
