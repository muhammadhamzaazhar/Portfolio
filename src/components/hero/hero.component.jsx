import { useRef } from "react";
import { motion } from "framer-motion";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import { FaReact } from "react-icons/fa";
import { SiPytorch, SiN8N } from "react-icons/si";

import HeroCanvas from "./heroCanvas.component";
import Typewriter from "./typewriter.component";
import CountUp from "./countUp.component";
import { profile, projects, socials, stackCount, testimonials } from "../../utils/data";
import "./hero.styles.scss";

const EASE = [0.22, 1, 0.36, 1];

const content = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

const stats = [
  { value: projects.length, label: "Projects built" },
  { value: testimonials.length, label: "Client reviews" },
  { value: stackCount, label: "Technologies" },
];

const chips = [
  { label: "React", icon: <FaReact />, color: "#61dafb", className: "hero-chip--a" },
  { label: "PyTorch", icon: <SiPytorch />, color: "#ee4c2c", className: "hero-chip--b" },
  { label: "n8n", icon: <SiN8N />, color: "#ea4b71", className: "hero-chip--c" },
];

const Hero = ({ ready }) => {
  const portraitRef = useRef(null);

  return (
    <section id="home" className="hero">
      <div className="hero__bg" aria-hidden="true" />
      <div className="hero__grid-pattern" aria-hidden="true" />
      <HeroCanvas anchorRef={portraitRef} visible={ready} />
      <div className="hero__shade" aria-hidden="true" />

      <div className="shell hero__layout">
        <motion.div
          className="hero__content"
          variants={content}
          initial="hidden"
          animate={ready ? "show" : "hidden"}
        >
          <motion.p variants={item} className="hero__eyebrow">
            <span className="hero__eyebrow-line" aria-hidden="true" />
            Hello world, I&apos;m
          </motion.p>

          <motion.h1 variants={item} className="hero__name">
            {profile.shortName}
          </motion.h1>

          <motion.p variants={item} className="hero__role">
            <span className="hero__prompt" aria-hidden="true">
              &gt;
            </span>
            <Typewriter words={profile.roles} />
          </motion.p>

          <motion.p variants={item} className="hero__bio">
            {profile.bio}
          </motion.p>

          <motion.div variants={item} className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              View My Work <FiArrowRight />
            </a>
            <a href="#contact" className="btn btn--ghost">
              Contact Me
            </a>
            {profile.resume && (
              <a href={profile.resume} className="btn btn--ghost" download>
                <FiDownload /> CV
              </a>
            )}
          </motion.div>

          <motion.ul variants={item} className="hero__socials" aria-label="Social links">
            {socials.map((social) => (
              <li key={social.name}>
                <a
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                >
                  {social.icon}
                </a>
              </li>
            ))}
          </motion.ul>

          <motion.ul variants={item} className="hero__stats">
            {stats.map((stat) => (
              <li key={stat.label}>
                <strong>
                  <CountUp value={stat.value} start={ready} />
                </strong>
                <span>{stat.label}</span>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 1.1, delay: 0.35, ease: EASE }}
        >
          <div className="portrait" ref={portraitRef}>
            <span className="portrait__glow" aria-hidden="true" />
            <span className="portrait__orbit" aria-hidden="true">
              <span className="portrait__node" />
            </span>
            <div className="portrait__frame">
              <img src={profile.photo} alt={profile.name} width="617" height="531" />
              <span className="portrait__sheen" aria-hidden="true" />
            </div>
            {chips.map((chip) => (
              <span
                key={chip.label}
                className={`hero-chip ${chip.className}`}
                style={{ "--chip-color": chip.color }}
                aria-hidden="true"
              >
                {chip.icon}
                {chip.label}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll to the next section">
        <span />
      </a>
    </section>
  );
};

export default Hero;
