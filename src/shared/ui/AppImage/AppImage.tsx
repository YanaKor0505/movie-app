import { useState } from "react";
import { Loader } from "../Loader";
import { EmptyImageIcon } from "../../icons";
import { TMDB_IMAGE_BASE_URL } from "../../constants";
import styles from "./AppImage.module.scss";

type Props = {
  alt: string;
  size?: string;
  src?: string | null;
  width?: number;
  height?: number;
  loading?: "lazy" | "eager";
  imagePath?: string | null;
  className?: string;
  loaderSize?: number;
};

export const AppImage = ({
  alt,
  size = "w500",
  src,
  width,
  height,
  loading = "lazy",
  imagePath,
  className,
  loaderSize = 24,
}: Props) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const imageSrc = imagePath
    ? `${TMDB_IMAGE_BASE_URL}/${size}${imagePath}`
    : src;

  if (!imageSrc || hasError) {
    return (
      <div className={styles.wrapper}>
        <div
          className={styles.posterPlaceholder}
          aria-label="Изображение отсутствует"
        >
          <EmptyImageIcon />
        </div>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      {!isLoaded && (
        <div className={styles.loader}>
          <Loader size={loaderSize} />
        </div>
      )}

      <img
        alt={alt}
        src={imageSrc}
        width={width}
        height={height}
        decoding="async"
        loading={loading}
        className={className}
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
      />
    </div>
  );
};
