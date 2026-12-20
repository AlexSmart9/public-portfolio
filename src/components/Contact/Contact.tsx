import { useState, type FormEvent } from "react";
import { FaEnvelope, FaLinkedin, FaGithub, FaPaperPlane } from "react-icons/fa";
import styles from "./Contact.module.css";

type FormStatus = "idle" | "submitting" | "success" | "error";

/**
 * Sección de Contacto.
 * Envía mensajes directamente mediante la API de Web3Forms sin dependencias externas.
 */
const Contact = () => {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState<string>("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", import.meta.env.VITE_WEB3FORMS_KEY ?? "");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setStatus("success");
        setFeedback("¡Mensaje enviado! Te responderé lo antes posible.");
        form.reset();
      } else {
        setStatus("error");
        setFeedback(data.message || "Hubo un error al enviar el mensaje.");
      }
    } catch {
      setStatus("error");
      setFeedback("No se pudo conectar con el servidor. Intenta de nuevo.");
    }
  };

  return (
    <section id="contact" className={styles.contact_section}>
      <h2 className={styles.section_title}>Contacto</h2>

      <div className={styles.contact_container}>
        {/* --- Columna de información directa --- */}
        <div className={styles.contact_info}>
          <h3>Hablemos</h3>
          <p>
            ¿Tienes un proyecto en mente, una vacante o simplemente quieres
            conectar? Envíame un mensaje por el formulario o contáctame
            directamente por estos medios.
          </p>

          <ul className={styles.direct_links}>
            <li>
              <a href="mailto:alejandro.mae.dev@gmail.com" className={styles.direct_link}>
                <FaEnvelope />
                <span>Enviar correo electrónico</span>
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/alejandro-martinez-esquivel-a899a4317"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.direct_link}
              >
                <FaLinkedin />
                <span>LinkedIn</span>
              </a>
            </li>
            <li>
              <a
                href="https://github.com/AlexSmart9"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.direct_link}
              >
                <FaGithub />
                <span>GitHub</span>
              </a>
            </li>
          </ul>
        </div>

        {/* --- Columna del formulario --- */}
        <form className={styles.contact_form} onSubmit={handleSubmit}>
          {/* Campo honeypot oculto para bloquear bots */}
          <input
            type="checkbox"
            name="botcheck"
            className={styles.hidden_field}
            tabIndex={-1}
            autoComplete="off"
          />

          <div className={styles.input_group}>
            <label htmlFor="name">Nombre</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Tu nombre"
              required
            />
          </div>

          <div className={styles.input_group}>
            <label htmlFor="email">Correo electrónico</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="correo@ejemplo.com"
              required
            />
          </div>

          <div className={styles.input_group}>
            <label htmlFor="subject">Asunto</label>
            <input
              id="subject"
              name="subject"
              type="text"
              placeholder="¿De qué trata tu mensaje?"
              required
            />
          </div>

          <div className={styles.input_group}>
            <label htmlFor="message">Mensaje</label>
            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="Cuéntame sobre tu proyecto o propuesta..."
              required
            />
          </div>

          <button
            type="submit"
            className={styles.submit_button}
            disabled={status === "submitting"}
          >
            <FaPaperPlane />
            <span>
              {status === "submitting" ? "Enviando..." : "Enviar mensaje"}
            </span>
          </button>

          {feedback && (
            <p
              className={`${styles.feedback} ${
                status === "success" ? styles.success : styles.error
              }`}
              role="status"
            >
              {feedback}
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;