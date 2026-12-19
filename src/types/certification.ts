export interface Certification {
  id: number;
  title: string;
  issuing_entity: string;
  /** Fecha en formato ISO desde la BD (ej. "2026-04-10") */
  date_acquisition: string;
  image_url: string;
}