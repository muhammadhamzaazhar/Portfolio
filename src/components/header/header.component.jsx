import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";

import useScrollSpy from "../../hooks/useScrollSpy";
import { profile } from "../../utils/data";
import "./header.styles.scss";

const EASE = [0.22, 1, 0.36, 1];
const pad = (n) => String(n).padStart(2, "0");

const Header = ({ links, ready }) => {
  const [open, setOpen] = useState(false);
  const activeId = useScrollSpy(links.map((link) => link.id));
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.3 });

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />

      <header className="header">
        <motion.div
          className="header__bar"
          initial={{ y: -40, opacity: 0 }}
          animate={ready ? { y: 0, opacity: 1 } : { y: -40, opacity: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
        >
          <a href="#home" className="header__logo" aria-label="Back to top">
            {profile.initials}
          </a>

          <nav className="header__nav" aria-label="Primary">
            {links.map((link, index) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`header__link ${isActive ? "is-active" : ""}`}
                  aria-current={isActive ? "true" : undefined}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="header__pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="header__index">{pad(index + 1)}</span>
                  {link.label}
                </a>
              );
            })}
          </nav>

          <a href="#contact" className="header__cta">
            Let&apos;s talk
          </a>

          <button
            type="button"
            className="header__toggle"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </motion.div>

        <AnimatePresence>
          {open && (
            <motion.nav
              id="mobile-nav"
              className="header__panel"
              aria-label="Mobile"
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              {links.map((link, index) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={activeId === link.id ? "is-active" : ""}
                  onClick={() => setOpen(false)}
                >
                  <span>{link.label}</span>
                  <span className="header__panel-index">{pad(index + 1)}</span>
                </a>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Header;
