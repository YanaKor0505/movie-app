import type {
  ContentCreditsDto,
  ContentDetailDto,
  MovieRatingsDto,
} from "@/entities";
import { useMovieAdditionalInfo } from "../model";
import type { ContentVariant } from "@/shared";
import styles from "./MovieAdditionalInfo.module.scss";
import clsx from "clsx";

type Props = {
  content: ContentDetailDto;
  contentType: ContentVariant;
  credits?: ContentCreditsDto;
  ratings?: MovieRatingsDto;
};

export const MovieAdditionalInfo = ({
  content,
  contentType,
  credits,
  ratings,
}: Props) => {
  const { info } = useMovieAdditionalInfo({
    content,
    contentType,
    credits,
    ratings,
  });

  return (
    <aside className={styles.additionalInfo}>
      <dl className={styles.list}>
        {info
          .filter((item) => item.value)
          .map(({ label, value }) => (
            <div className={styles.item} key={label}>
              <dt className={styles.label}>{label}</dt>
              <dd
                className={clsx(styles.value, {
                  [styles.rating]: label.includes("Рейтинг"),
                })}
              >
                {value}
              </dd>
            </div>
          ))}
      </dl>
    </aside>
  );
};
