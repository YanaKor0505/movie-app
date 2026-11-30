import type { ContentType } from "../../../model";
import styles from "../MovieCard.module.scss";

type Props = {
  title: string;
  voteAverage: number;
  contentType: ContentType;
  genres: string[];
};

export const MovieCardInfo = ({
  title,
  voteAverage,
  contentType,
  genres,
}: Props) => {
  return (
    <div className={styles.info}>
      <p className={styles.meta}>
        <span>{voteAverage.toFixed(1)}</span>
        {" · "}
        {contentType === "tv" ? "Сериал" : "Фильм"}
        {genres.length > 0 && ` · ${genres.join(", ")}`}
      </p>

      <h2 className={styles.titleMovie}>{title}</h2>
    </div>
  );
};
