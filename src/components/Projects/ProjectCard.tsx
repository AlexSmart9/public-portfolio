import { useState } from "react";
import { FaGithub, FaExternalLinkAlt, FaSyncAlt } from "react-icons/fa";
import type { Project } from "../../types/project";
import styles from "./ProjectCard.module.css";

interface ProjectCardProps {
  /** Datos del proyecto provenientes de la API */
  project: Project;
}

/**
 * Tarjeta interactiva con efecto flip 3D.
 * Muestra vista previa, stack y enlaces al frente; descripción detallada al reverso.
 * El giro se controla por clic/tap (en lugar de :hover) para garantizar usabilidad táctil.
 */
const ProjectCard = ({ project }: ProjectCardProps) => {
  const [isFlipped, setIsFlipped] = useState(false);

  // La API devuelve las tecnologías como string plano separado por comas
  const techList = project.technologies
    ? project.technologies.split(",").map((tech) => tech.trim())
    : [];

  /**
   * Evita que al hacer clic en los enlaces externos se dispare
   * el evento onClick del contenedor padre y se voltee la tarjeta.
   */
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.stopPropagation();
  };

  return (
    <article
      className={styles.card_container}
      onClick={() => setIsFlipped((prev) => !prev)}
    >
      {/* Se aplica transform en línea para garantizar la transición 3D consistente entre navegadores */}
      <div
        className={styles.card_inner}
        style={{ transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
      >
        {/* --- Cara frontal --- */}
        <div className={styles.card_front}>
          <div className={styles.image_wrapper}>
            <img
              src={project.image_url}
              alt={project.title}
              className={styles.project_image}
              loading="lazy"
            />
            <span className={styles.status_badge}>{project.status}</span>
          </div>

          <div className={styles.front_content}>
            <h3 className={styles.title}>{project.title}</h3>

            <div className={styles.tech_list}>
              {techList.map((tech, index) => (
                <span key={index} className={styles.tech_badge}>
                  {tech}
                </span>
              ))}
            </div>

            <div className={styles.links_container}>
              {project.repo_url && (
                <a
                  href={project.repo_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${styles.action_link} ${styles.secondary_link}`}
                  onClick={handleLinkClick}
                >
                  <FaGithub size="1rem" /> Repo
                </a>
              )}

              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${styles.action_link} ${styles.primary_link}`}
                  onClick={handleLinkClick}
                >
                  <FaExternalLinkAlt /> Demo
                </a>
              )}
            </div>

            <span className={styles.flip_hint}>
              <FaSyncAlt /> Ver detalles
            </span>
          </div>
        </div>

        {/* --- Cara trasera --- */}
        <div className={styles.card_back}>
          <h3 className={styles.title}>{project.title}</h3>
          <p className={styles.description}>{project.description}</p>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;