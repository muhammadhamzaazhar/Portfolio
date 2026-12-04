import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiMail, FiMessageSquare, FiX } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

import { profile } from "../../utils/data";
import "./floatingContact.styles.scss";

const FloatingContact = ({ ready }) => {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.5);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    const onPointer = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const visible = ready && (shown || open);

  return (
    <div ref={rootRef} className={`fab ${visible ? "is-visible" : ""}`}>
      <AnimatePresence>
        {open && (
          <motion.div
            id="fab-card"
            className="fab__card"
            initial={{ opacity: 0, y: 14, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.95 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="fab__head">
              <img src={profile.photo} alt="" />
              <div>
                <strong>{profile.shortName}</strong>
                <span>
                  <i className="fab__online" aria-hidden="true" /> Let&apos;s talk about your project
                </span>
              </div>
            </div>
            <p className="fab__text">Got something in mind? Pick whatever&apos;s easiest for you.</p>
            <div className="fab__actions">
              <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer">
                <FaWhatsapp /> WhatsApp
              </a>
              <a href={`mailto:${profile.email}`}>
                <FiMail /> Email
              </a>
              <a href="#contact" onClick={() => setOpen(false)}>
                <FiMessageSquare /> Contact form
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        className="fab__trigger"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="fab-card"
        aria-label={open ? "Close contact options" : "Open contact options"}
        tabIndex={visible ? 0 : -1}
      >
        <span className="fab__ring" aria-hidden="true" />
        {open ? (
          <span className="fab__close">
            <FiX />
          </span>
        ) : (
          <img src={profile.photo} alt="" />
        )}
      </button>
    </div>
  );
};

export default FloatingContact;
