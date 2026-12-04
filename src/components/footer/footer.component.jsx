import { FiArrowUp } from "react-icons/fi";

import GlyphField from "../glyphField/glyphField.component";
import { profile, socials } from "../../utils/data";
import "./footer.styles.scss";

const Footer = ({ links }) => {
  return (
    <footer className="footer">
      <GlyphField side="split" />
      <div className="shell footer__grid">
        <div className="footer__brand">
          <a href="#home" className="footer__name gradient-text">
            {profile.name}
          </a>
          <p className="footer__tagline">{profile.tagline}</p>
        </div>

        <nav aria-label="Footer">
          <h3 className="footer__heading">Quick nav</h3>
          <ul className="footer__links">
            {links.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="footer__heading">Connect</h3>
          <ul className="footer__socials">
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
          </ul>
          <a href={`mailto:${profile.email}`} className="footer__email">
            {profile.email}
          </a>
        </div>
      </div>

      <div className="shell footer__bottom">
        <p>
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <a href="#home" className="footer__top">
          Back to top <FiArrowUp />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
