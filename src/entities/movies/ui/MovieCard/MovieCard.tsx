import { Link } from "react-router-dom";
import { FavoriteButton } from "@/features";
import {
  getMovieCardData,
  type ContentDetailDto,
  type ContentDto,
} from "../../model";
import { MovieCardImage } from "./MovieCardImage";
import { MovieCardInfo } from "./MovieCardInfo";
import { MovieCardSearchInfo } from "./MovieCardSearchInfo";
import { useAuth } from "@/app/providers";
import { MOVIE_CARD_VARIANT, type MovieCardVariant } from "@/shared";
import styles from "./MovieCard.module.scss";

type Props = {
  movie: ContentDto | ContentDetailDto;
  variant?: MovieCardVariant;
  genres?: string[];
  loading?: "lazy" | "eager";
  onClick?: () => void;
};

export const MovieCard = ({
  movie,
  variant = MOVIE_CARD_VARIANT.SLIDER,
  genres = [],
  loading = "lazy",
  onClick,
}: Props) => {
  const {
    id,
    displayTitle,
    imagePath,
    imageWidth,
    imageHeight,
    voteAverage,
    contentType,
    detailPath,
  } = getMovieCardData(movie, variant);
  const { user, isLoading } = useAuth();

  return (
    <article className={`${styles.movieCard} ${styles[variant]}`}>
      <Link to={detailPath} className={styles.linkMovie} onClick={onClick}>
        <MovieCardImage
          imagePath={imagePath}
          title={displayTitle}
          loading={loading}
          width={imageWidth}
          height={imageHeight}
        />

        {variant === MOVIE_CARD_VARIANT.SLIDER && (
          <h2 className={styles.titleMovie}>{displayTitle}</h2>
        )}

        {variant === MOVIE_CARD_VARIANT.CATALOG && (
          <MovieCardInfo
            title={displayTitle}
            voteAverage={voteAverage}
            contentType={contentType}
            genres={genres}
          />
        )}

        {variant === MOVIE_CARD_VARIANT.SEARCH && (
          <MovieCardSearchInfo title={displayTitle} contentType={contentType} />
        )}
      </Link>

      {variant !== MOVIE_CARD_VARIANT.SEARCH && !isLoading && user && (
        <div className={styles.favoriteButton}>
          <FavoriteButton contentId={id} contentType={contentType} />
        </div>
      )}
    </article>
  );
};
