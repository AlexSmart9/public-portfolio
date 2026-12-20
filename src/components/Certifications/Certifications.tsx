import { useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaTimes } from "react-icons/fa";
import { useFetch } from "../../hooks/useFetch";
import type { Certification } from "../../types/certification";
import styles from "./Certifications.module.css";
import Skeleton from "../Skeleton/Skeleton";

/**
 * Formatea una fecha YYYY-MM-DD a un formato legible en español (ej. "Abr 2026").
 * Usa T00:00:00 para evitar desfases de zona horaria.
 */
const formatDate = (dateString: string): string => {
  const date = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateString;

  return new Intl.DateTimeFormat("es-MX", {
    month: "short",
    year: "numeric",
  }).format(date);
};

/**
 * Sección de Educación y Certificaciones.
 * Muestra un carrusel horizontal con vista ampliada (lightbox) al hacer clic en un diploma.
 */
const Certifications = () => {
  const {
    data: certifications,
    loading,
    error,
  } = useFetch<Certification[]>("/certifications");

  const trackRef = useRef<HTMLDivElement>(null);
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  const handleScroll = (direction: "left" | "right") => {
    if (!trackRef.current) return;
    const scrollAmount = 340;
    trackRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  if (loading) {
    return (
      <section id="certifications" className={styles.certifications_section}>
        <h2 className={styles.section_title}>Educación y Certificaciones</h2>

        <div className={styles.carousel_wrapper}>
          <div className={styles.carousel_track}>
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className={styles.cert_card}>
                <Skeleton height="220px" borderRadius="0" />

                <div className={styles.card_body}>
                  <Skeleton width="80%" height="20px" />
                  <div className={styles.cert_meta}>
                    <Skeleton width="45%" height="14px" />
                    <Skeleton width="25%" height="14px" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="certifications" className={styles.certifications_section}>
        <p>Error: {error}</p>
      </section>
    );
  }

  return (
    <section id="certifications" className={styles.certifications_section}>
      <h2 className={styles.section_title}>Educación y Certificaciones</h2>

      <div className={styles.carousel_wrapper}>
        <button
          type="button"
          className={styles.nav_button}
          onClick={() => handleScroll("left")}
          aria-label="Certificación anterior"
        >
          <FaChevronLeft />
        </button>

        <div className={styles.carousel_track} ref={trackRef}>
          {certifications?.map((cert) => (
            <article key={cert.id} className={styles.cert_card}>
              <button
                type="button"
                className={styles.image_button}
                onClick={() => setSelectedCert(cert)}
                aria-label={`Ampliar certificado: ${cert.title}`}
              >
                <img
                  src={cert.image_url}
                  alt={cert.title}
                  className={styles.cert_image}
                  loading="lazy"
                />
              </button>

              <div className={styles.card_body}>
                <h3 className={styles.cert_title}>{cert.title}</h3>
                <div className={styles.cert_meta}>
                  <span className={styles.entity}>{cert.issuing_entity}</span>
                  <span className={styles.date}>
                    {formatDate(cert.date_acquisition)}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <button
          type="button"
          className={styles.nav_button}
          onClick={() => handleScroll("right")}
          aria-label="Siguiente certificación"
        >
          <FaChevronRight />
        </button>
      </div>

      {/* Modal / Lightbox para ver el certificado en grande */}
      {selectedCert && (
        <div
          className={styles.modal_overlay}
          onClick={() => setSelectedCert(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title}
        >
          <div
            className={styles.modal_content}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className={styles.close_button}
              onClick={() => setSelectedCert(null)}
              aria-label="Cerrar vista previa"
            >
              <FaTimes />
            </button>
            <img
              src={selectedCert.image_url}
              alt={selectedCert.title}
              className={styles.modal_image}
            />
            <p className={styles.modal_caption}>
              {selectedCert.title} — {selectedCert.issuing_entity}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default Certifications;