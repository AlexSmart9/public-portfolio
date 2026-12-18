export interface Skill {
  id: number;
  name: string;
  /** Nombre exacto del componente en react-icons (ej. "SiPhp", "SiReact") */
  icon_class: string;
  /** Categoría usada para agrupar en secciones (ej. "Technical Skill", "Soft Skill") */
  category: string;
}