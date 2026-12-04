import { useCallback, useMemo, useState } from "react";
import { MotionConfig } from "framer-motion";

import Intro from "./components/intro/intro.component";
import Header from "./components/header/header.component";
import Hero from "./components/hero/hero.component";
import About from "./components/about/about.component";
import Experience from "./components/experience/experience.component";
import Projects from "./components/projects/projects.component";
import ProjectModal from "./components/projects/projectModal.component";
import Testimonials from "./components/testimonials/testimonials.component";
import Skills from "./components/skills/skills.component";
import Education from "./components/education/education.component";
import Contact from "./components/contact/contact.component";
import Footer from "./components/footer/footer.component";
import FloatingContact from "./components/floatingContact/floatingContact.component";
import { education, experience, projects } from "./utils/data";

const INTRO_KEY = "portfolio-intro-seen";

const shouldSkipIntro = () => {
  try {
    return (
      sessionStorage.getItem(INTRO_KEY) === "1" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  } catch {
    return true;
  }
};

const rememberIntro = () => {
  try {
    sessionStorage.setItem(INTRO_KEY, "1");
    return true;
  } catch {
    return false;
  }
};

const App = () => {
  const [introDone, setIntroDone] = useState(shouldSkipIntro);
  const [projectFilter, setProjectFilter] = useState("all");
  const [activeProject, setActiveProject] = useState(null);

  const navLinks = useMemo(
    () =>
      [
        { id: "about", label: "About" },
        experience.length > 0 && { id: "experience", label: "Experience" },
        { id: "projects", label: "Projects" },
        { id: "testimonials", label: "Reviews" },
        { id: "stack", label: "Stack" },
        education.length > 0 && { id: "education", label: "Education" },
        { id: "contact", label: "Contact" },
      ].filter(Boolean),
    []
  );

  const finishIntro = useCallback(() => {
    rememberIntro();
    setIntroDone(true);
  }, []);

  const selectCategory = useCallback((category) => {
    setProjectFilter(category);
    document.getElementById("projects")?.scrollIntoView({ block: "start" });
  }, []);

  const openProjectById = useCallback((id) => {
    setActiveProject(projects.find((project) => project.id === id) || null);
  }, []);

  const closeProject = useCallback(() => setActiveProject(null), []);

  return (
    <MotionConfig reducedMotion="user">
      {!introDone && <Intro onDone={finishIntro} />}

      <Header links={navLinks} ready={introDone} />

      <main>
        <Hero ready={introDone} />
        <About onSelectCategory={selectCategory} />
        <Experience items={experience} />
        <Projects
          filter={projectFilter}
          onFilterChange={setProjectFilter}
          onOpen={setActiveProject}
        />
        <Testimonials onOpenProject={openProjectById} />
        <Skills />
        <Education items={education} />
        <Contact />
      </main>

      <Footer links={navLinks} />
      <FloatingContact ready={introDone} />
      <ProjectModal project={activeProject} onClose={closeProject} />
    </MotionConfig>
  );
};

export default App;
