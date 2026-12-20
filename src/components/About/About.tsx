import styles from './About.module.css';
import { FaLinkedin, FaGithub } from "react-icons/fa";

const About = () => {
  return (
    <section id="about" className={styles.about_section}>
      <div className={`${styles.about_container} max-width-container`}>
        <div className={styles.avatar_wrapper}>
          <img src="/profile.jpg" alt="Foto de Alejandro" />
        </div>

        <div className={styles.header}>
          <h1>Ingeniero en Sistemas</h1>
          <h2>Desarrollo de Software, Redes, Aprendizaje Automático</h2>
        </div>

        <p className={styles.bio}>
          Soy estudiante de Ingeniería en Sistemas y desarrollador de software enfocado en la creación de aplicaciones escalables. Mi especialidad actual es el desarrollo Full-Stack dentro del ecosistema de JavaScript y TypeScript (React, Node.js). Sin embargo, veo los lenguajes como herramientas, por lo que tengo la flexibilidad de adaptarme a nuevos entornos como Python si el proyecto lo requiere. Me apasiona ir más allá de la sintaxis para comprender la lógica y la arquitectura detrás del código. Además, dedico tiempo a expandir mi visión tecnológica estudiando activamente ramas como el aprendizaje automático y la ciberseguridad, lo que me permite diseñar soluciones cada vez más robustas.
        </p>

        <div className={styles.cv_wrapper}>
          <a
            href="/CV_Alejandro_Martinez.pdf"
            download="CV_Alejandro_Martinez.pdf"
            className={styles.download_button}
            aria-label="Descargar CV"
          >
            Descargar CV
          </a>
        </div>

        <div className={styles.social_links}>
          <div className={styles.link}>
            <a
              className={styles.linkedin}
              href="https://www.linkedin.com/in/alejandro-martinez-esquivel-a899a4317"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
          </div>
          <div className={styles.link}>
            <a
              className={styles.github}
              href="https://github.com/AlexSmart9"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;