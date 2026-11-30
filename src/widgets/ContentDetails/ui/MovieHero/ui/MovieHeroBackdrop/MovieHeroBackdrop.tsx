import { AppImage } from "@/shared";
import styles from "./MovieHeroBackdrop.module.scss";

type Props = {
  alt: string;
  imagePath: string | null;
};

export const MovieHeroBackdrop = ({ alt, imagePath }: Props) => {
  return (
    <div className={styles.backdropWrapper}>
      <AppImage
        alt={alt}
        size="original"
        loading="eager"
        key={imagePath}
        imagePath={imagePath}
        className={styles.backdrop}
        loaderSize={70}
      />
    </div>
  );
};
