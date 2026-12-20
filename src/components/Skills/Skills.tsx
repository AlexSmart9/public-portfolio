import * as BiIcons from "react-icons/bi";
import * as SiIcons from "react-icons/si";
import type { IconType } from "react-icons";
import { useFetch } from "../../hooks/useFetch";
import type { Skill } from "../../types/skill";
import styles from "./Skills.module.css";
import Skeleton from "../Skeleton/Skeleton";

/**
 * Mapa de colores oficiales por tecnología para mantener consistencia visual.
 * Si un ícono no está listado, se usa `--primary-color` como respaldo.
 */
const ICON_COLORS_MAP: Record<string, string> = {
  SiJavascript: "#F7DF1E",
  SiHtml5: "#E34C26",
  SiCss: "#2965F1",
  SiPostgresql: "#336791",
  SiNodedotjs: "#339933",
  SiReact: "#61DAFB",
  SiTypescript: "#3178C6",
  SiPhp: "#777BB4",
  SiGit: "#F05032",
  SiDocker: "#2496ED",
  SiMongodb: "#47A248",
  SiPython: "#3776AB",
  BiNetworkChart: "#16a34a",
  BiBadgeCheck: "#818CF8",
};

/**
 * Resuelve dinámicamente el componente de react-icons según su prefijo (`Si` o `Bi`).
 * Aplica el color oficial de marca o `--primary-color` por defecto.
 */
const renderSkillIcon = (iconName: string) => {
  const iconColor = ICON_COLORS_MAP[iconName] ?? "var(--primary-color)";
  let IconComponent: IconType | undefined;

  if (iconName.startsWith("Si")) {
    IconComponent = (SiIcons as Record<string, IconType>)[iconName];
  } else if (iconName.startsWith("Bi")) {
    IconComponent = (BiIcons as Record<string, IconType>)[iconName];
  }

  if (IconComponent) {
    return <IconComponent size="2rem" color={iconColor} />;
  }

  return <BiIcons.BiCodeAlt size="2rem" color="var(--primary-color)" />;
};

/**
 * Sección de habilidades.
 * Consume `/skills` y agrupa los resultados en Habilidades Técnicas y Blandas.
 */
const Skills = () => {
  const { data: skills, loading, error } = useFetch<Skill[]>("/skills");

  if (loading) {
    return (
      <section id="skills" className={styles.skills_section}>
        <h2 className={styles.section_title}>Habilidades</h2>

        {/* --- Esqueleto Habilidades Técnicas --- */}
        <div className={styles.category_group}>
          <h3 className={styles.category_title}>Habilidades Técnicas</h3>
          <div className={styles.skills_grid}>
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className={styles.skill_card}>
                <Skeleton width="36px" height="36px" borderRadius="8px" />
                <Skeleton width="75%" height="14px" />
              </div>
            ))}
          </div>
        </div>

        {/* --- Esqueleto Habilidades Blandas --- */}
        <div className={styles.category_group}>
          <h3 className={styles.category_title}>Habilidades Blandas</h3>
          <div className={styles.skills_grid}>
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className={styles.skill_card}>
                <Skeleton width="36px" height="36px" borderRadius="8px" />
                <Skeleton width="75%" height="14px" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="skills" className={styles.skills_section}>
        <p>Error: {error}</p>
      </section>
    );
  }

  const technicalSkills =
    skills?.filter((skill) => skill.category === "Technical Skill") ?? [];

  const softSkills =
    skills?.filter((skill) => skill.category !== "Technical Skill") ?? [];

  return (
    <section id="skills" className={styles.skills_section}>
      <h2 className={styles.section_title}>Habilidades</h2>

      {/* --- Habilidades Técnicas --- */}
      {technicalSkills.length > 0 && (
        <div className={styles.category_group}>
          <h3 className={styles.category_title}>Habilidades Técnicas</h3>
          <div className={styles.skills_grid}>
            {technicalSkills.map((skill) => (
              <div key={skill.id} className={styles.skill_card}>
                <span className={styles.icon_wrapper}>
                  {renderSkillIcon(skill.icon_class)}
                </span>
                <span className={styles.skill_name}>{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* --- Habilidades Blandas --- */}
      {softSkills.length > 0 && (
        <div className={styles.category_group}>
          <h3 className={styles.category_title}>Habilidades Blandas</h3>
          <div className={styles.skills_grid}>
            {softSkills.map((skill) => (
              <div key={skill.id} className={styles.skill_card}>
                <span className={styles.icon_wrapper}>
                  {renderSkillIcon(skill.icon_class)}
                </span>
                <span className={styles.skill_name}>{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Skills;