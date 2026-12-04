import { FiExternalLink, FiFileText, FiGithub } from "react-icons/fi";

const ProjectLinks = ({ project, className = "" }) => {
  const links = [
    project.github && { href: project.github, label: "Source code", icon: <FiGithub /> },
    project.live && { href: project.live, label: "Live demo", icon: <FiExternalLink /> },
    project.doc && { href: project.doc, label: "Documentation (PDF)", icon: <FiFileText /> },
  ].filter(Boolean);

  if (!links.length) return null;

  return (
    <div className={`project-links ${className}`}>
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title}: ${link.label}`}
          title={link.label}
        >
          {link.icon}
        </a>
      ))}
    </div>
  );
};

export default ProjectLinks;
