import { useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useFetch } from "../../hooks/useFetch";
import type { Project } from "../../types/project";
import ProjectCard from "./ProjectCard";
import styles from "./Projects.module.css";

/**
 * Desplazamiento horizontal por clic en escritorio:
 * 320px (ancho de la tarjeta) + 24px (gap del carrusel).
 */
const CAROUSEL_SCROLL_AMOUNT = 344;

/**
 * Sección principal de proyectos.
 * Consume el endpoint `/projects` y renderiza un carrusel horizontal
 * con soporte nativo para scroll-snap en móvil y controles de flecha en escritorio.
 */
const Projects = () => {
  const { data: projects, loading, error } = useFetch<Project[]>("/projects");
  const carouselRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!carouselRef.current) return;

    carouselRef.current.scrollBy({
      left: direction === "left" ? -CAROUSEL_SCROLL_AMOUNT : CAROUSEL_SCROLL_AMOUNT,
      behavior: "smooth",
    });
  };

  if (loading) {
    return (
      <section id="projects" className={styles.projects_section}>
        <p>Cargando proyectos...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section id="projects" className={styles.projects_section}>
        <p>Error: {error}</p>
      </section>
    );
  }

  return (
    <section id="projects" className={styles.projects_section}>
      <h2 className={styles.projects_title}>Proyectos</h2>

      <div className={styles.carousel_wrapper}>
        <button
          className={`${styles.nav_button} ${styles.prev}`}
          onClick={() => scroll("left")}
          aria-label="Proyecto anterior"
        >
          <FaChevronLeft />
        </button>

        <div className={styles.carousel_track} ref={carouselRef}>
          {projects?.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <button
          className={`${styles.nav_button} ${styles.next}`}
          onClick={() => scroll("right")}
          aria-label="Siguiente proyecto"
        >
          <FaChevronRight />
        </button>
      </div>
    </section>
  );
};

export default Projects;