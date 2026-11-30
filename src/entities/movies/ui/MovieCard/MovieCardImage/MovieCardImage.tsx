import { AppImage } from "@/shared";
import styles from "../MovieCard.module.scss";

type Props = {
  imagePath: string | null;
  title: string;
  loading: "lazy" | "eager";
  width: number;
  height: number;
};

export const MovieCardImage = ({
  imagePath,
  title,
  loading,
  width,
  height,
}: Props) => {
  return (
    <div className={styles.imageWrapper}>
      <AppImage
        alt={title}
        size="w500"
        width={width}
        height={height}
        loading={loading}
        key={imagePath}
        imagePath={imagePath}
        className={styles.posterMovie}
      />
    </div>
  );
};
