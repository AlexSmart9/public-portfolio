import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaCalendarAlt, FaSearch } from "react-icons/fa";
import { useFetch } from "../../hooks/useFetch";
import Skeleton from "../../components/Skeleton/Skeleton";
import type { Post } from "../../types/post";
import styles from "./Blog.module.css";

/**
 * Formatea timestamps de PostgreSQL a una fecha legible (ej. "15 may 2026").
 */
const formatPostDate = (dateString: string): string => {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;

  return new Intl.DateTimeFormat("es-MX", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
};

/**
 * Página independiente del Blog técnico.
 * Incluye navegación de retorno al portafolio, filtro de búsqueda en vivo
 * y renderizado adaptable para publicaciones con o sin imagen.
 */
const Blog = () => {
  const { data: posts, loading, error } = useFetch<Post[]>("/posts");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  const filteredPosts =
    posts?.filter((post) => {
      const query = searchTerm.toLowerCase();
      return (
        post.title.toLowerCase().includes(query) ||
        post.content.toLowerCase().includes(query)
      );
    }) ?? [];

  return (
    <main className={styles.blog_page}>
      {/* --- Barra superior minimalista --- */}
      <header className={styles.top_bar}>
        <Link to="/" className={styles.back_button}>
          <FaArrowLeft />
          <span>Volver al portafolio</span>
        </Link>
        {/* Aquí a la derecha podrás colocar tu ThemeToggle si decides agregarlo después */}
      </header>

      {/* --- Cabecera del Blog --- */}
      <section className={styles.hero}>
        <h1 className={styles.page_title}>Blog & Notas Técnicas</h1>
        <p className={styles.page_subtitle}>
          Apuntes de aprendizaje sobre desarrollo de software, redes y ciberseguridad.
        </p>

        <div className={styles.search_wrapper}>
          <FaSearch className={styles.search_icon} />
          <input
            type="search"
            className={styles.search_input}
            placeholder="Buscar artículos o temas..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Buscar publicaciones"
          />
        </div>
      </section>

      {/* --- Estados de carga / error / feed --- */}
      {loading && (
        <div className={styles.posts_feed}>
          {Array.from({ length: 2 }).map((_, index) => (
            <article key={index} className={styles.post_card}>
              <Skeleton width="30%" height="14px" />
              <Skeleton width="75%" height="26px" />
              <Skeleton width="100%" height="16px" />
              <Skeleton width="100%" height="16px" />
              <Skeleton width="85%" height="16px" />
              {index === 0 && <Skeleton width="100%" height="220px" borderRadius="10px" />}
            </article>
          ))}
        </div>
      )}

      {error && (
        <p className={styles.status_message}>
          No se pudieron cargar las publicaciones: {error}
        </p>
      )}

      {!loading && !error && filteredPosts.length === 0 && (
        <p className={styles.status_message}>
          No se encontraron artículos que coincidan con "{searchTerm}".
        </p>
      )}

      {!loading && !error && filteredPosts.length > 0 && (
        <div className={styles.posts_feed}>
          {filteredPosts.map((post) => (
            <article key={post.id} className={styles.post_card}>
              <div className={styles.post_meta}>
                <FaCalendarAlt />
                <time dateTime={post.created_at}>
                  {formatPostDate(post.created_at)}
                </time>
              </div>

              <h2 className={styles.post_title}>{post.title}</h2>

              {post.image_url && (
                <div className={styles.image_wrapper}>
                  <img
                    src={post.image_url}
                    alt={post.title}
                    className={styles.post_image}
                    loading="lazy"
                  />
                </div>
              )}

              <div className={styles.post_content}>{post.content}</div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
};

export default Blog;