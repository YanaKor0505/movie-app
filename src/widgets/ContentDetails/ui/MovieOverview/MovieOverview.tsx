import type { ContentDetailDto } from "@/entities";
import { CONTENT_VARIANT, type ContentVariant } from "@/shared";
import styles from "./MovieOverview.module.scss";

type Props = {
  content: ContentDetailDto;
  contentType: ContentVariant;
};

export const MovieOverview = ({ content, contentType }: Props) => {
  const isMovie = contentType === CONTENT_VARIANT.MOVIE;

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
