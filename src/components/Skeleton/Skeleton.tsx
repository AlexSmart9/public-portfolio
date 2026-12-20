import styles from "./Skeleton.module.css";

interface SkeletonProps {
  width?: string;
  height?: string;
  borderRadius?: string;
  className?: string;
}

/**
 * Bloque reutilizable con animación shimmer para estados de carga (Skeleton Screen).
 */
const Skeleton = ({
  width = "100%",
  height = "20px",
  borderRadius = "8px",
  className = "",
}: SkeletonProps) => {
  return (
    <div
      className={`${styles.skeleton} ${className}`}
      style={{ width, height, borderRadius }}
      aria-hidden="true"
    />
  );
};

export default Skeleton;