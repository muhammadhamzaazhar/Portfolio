import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiAlertCircle, FiCheck, FiMail, FiMapPin, FiSend } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

import GlyphField from "../glyphField/glyphField.component";
import Reveal from "../reveal/reveal.component";
import SectionHeading from "../sectionHeading/sectionHeading.component";
import { contactFormEndpoint, profile, socials } from "../../utils/data";
import "./contact.styles.scss";

const NEEDS = ["Web app", "AI / ML model", "Automation", "Voice agent", "Something else"];

const Contact = () => {
  const [need, setNeed] = useState(NEEDS[0]);
  const [status, setStatus] = useState("idle");
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    data.append("service", need);
    setStatus("sending");

    try {
      const response = await fetch(contactFormEndpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      form.reset();
      setNeed(NEEDS[0]);
      setStatus("idle");
      setToast({ type: "success", text: "Message sent! I'll get back to you soon." });
    } catch {
      setStatus("idle");
      setToast({
        type: "error",
        text: "Something went wrong. Please try again or email me directly.",
      });
    }
  };

  return (
    <section id="contact" className="section contact">
      <GlyphField side="split" />
      <div className="shell">
        <SectionHeading tag="Contact" />

        <div className="contact__layout">
          <Reveal className="contact__intro">
            <p className="contact__eyebrow">Let&apos;s build together</p>
            <h2 className="contact__title">
              Have an idea worth <span className="gradient-text">building?</span>
            </h2>
            <p className="contact__text">
              Tell me about your product, model or workflow. Whether it&apos;s a web app, an AI
              model or a voice agent, send the details and I&apos;ll get back to you with next
              steps.
            </p>

            <ul className="contact__channels">
              <li>
                <a href={`mailto:${profile.email}`}>
                  <span className="contact__channel-icon">
                    <FiMail />
                  </span>
                  <span>
                    <small>Email</small>
                    {profile.email}
                  </span>
                </a>
              </li>
              <li>
                <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer">
                  <span className="contact__channel-icon">
                    <FaWhatsapp />
                  </span>
                  <span>
                    <small>WhatsApp</small>
                    {profile.phone}
                  </span>
                </a>
              </li>
              <li>
                <div>
                  <span className="contact__channel-icon">
                    <FiMapPin />
                  </span>
                  <span>
                    <small>Location</small>
                    {profile.location}
                  </span>
                </div>
              </li>
            </ul>

            <ul className="contact__socials" aria-label="Social links">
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
          </Reveal>

          <Reveal delay={0.1}>
            <form className="contact-panel" onSubmit={handleSubmit} noValidate>
              <fieldset className="contact-panel__needs">
                <legend className="field__label">What do you need?</legend>
                <div className="contact-panel__chips">
                  {NEEDS.map((option) => (
                    <button
                      type="button"
                      key={option}
                      className={`need-chip ${need === option ? "is-active" : ""}`}
                      aria-pressed={need === option}
                      onClick={() => setNeed(option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="contact-panel__row">
                <label className="field">
                  <span className="field__label">Your name</span>
                  <input
                    className="field__input"
                    type="text"
                    name="name"
                    autoComplete="name"
                    placeholder="How should I address you?"
                    required
                  />
                </label>
                <label className="field">
                  <span className="field__label">Email address</span>
                  <input
                    className="field__input"
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    required
                  />
                </label>
              </div>

              <label className="field">
                <span className="field__label">Message</span>
                <textarea
                  className="field__input field__input--area"
                  name="message"
                  rows="6"
                  placeholder="Tell me about your project, timeline and goals..."
                  required
                />
              </label>

              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                className="contact-panel__trap"
                aria-hidden="true"
              />

              <div className="contact-panel__footer">
                <p className="contact-panel__note">
                  Prefer chat?{" "}
                  <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer">
                    Message me on WhatsApp
                  </a>
                </p>
                <button
                  type="submit"
                  className="btn btn--primary contact-panel__submit"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? (
                    <>
                      <span className="spinner" aria-hidden="true" /> Sending...
                    </>
                  ) : (
                    <>
                      Send Message <FiSend />
                    </>
                  )}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            className={`toast toast--${toast.type}`}
            role="status"
            initial={{ opacity: 0, y: 24, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 24, x: "-50%" }}
          >
            {toast.type === "success" ? <FiCheck /> : <FiAlertCircle />}
            {toast.text}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Contact;
