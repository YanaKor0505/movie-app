import type { ContentDetailDto } from "@/entities";
import styles from "./MovieOverview.module.scss";

type Props = {
  content: ContentDetailDto;
  contentType: "movie" | "tv";
};

export const MovieOverview = ({ content, contentType }: Props) => {
  const isMovie = contentType === "movie";

  return (
    <div className={styles.overview}>
      <h2 className={styles.title}> {isMovie ? "О фильме" : "О сериале"}</h2>
      <p className={styles.description}>
        {content.overview ||
          `Описание ${isMovie ? "фильма" : "сериала"} пока отсутствует.`}
      </p>
    </div>
  );
};
