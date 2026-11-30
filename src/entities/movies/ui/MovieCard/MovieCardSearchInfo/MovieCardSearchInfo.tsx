import type { ContentType } from "../../../model";
import styles from "../MovieCard.module.scss";

type Props = {
  title: string;
  contentType: ContentType;
};

export const MovieCardSearchInfo = ({ title, contentType }: Props) => {
  return (
    <div className={styles.searchInfo}>
      <span className={styles.titleMovie}>{title}</span>
      <span className={styles.movieType}>
        {contentType === "tv" ? "Сериал" : "Фильм"}
      </span>
    </div>
  );
};
