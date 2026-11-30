import { type ContentType } from "@/entities";
import { useFavoriteButton } from "../model";
import { FavoriteButtonIcon } from "./FavoriteButtonIcon";
import clsx from "clsx";
import styles from "./FavoriteButton.module.scss";

type Props = {
  contentId: number;
  contentType: ContentType;
  className?: string;
};

export const FavoriteButton = ({
  contentId,
  contentType,
  className,
}: Props) => {
  const {
    isLoading,
    isPending,
    isFavorite,
    isAnimating,
    handleClick,
    handleAnimationEnd,
  } = useFavoriteButton({ contentId, contentType });

  return (
    <button
      className={clsx(styles.button, isFavorite && styles.active, className)}
      type="button"
      onClick={handleClick}
      disabled={isLoading || isPending}
      aria-label={isFavorite ? "Удалить из избранного" : "Добавить в избранное"}
      aria-pressed={isFavorite}
    >
      <FavoriteButtonIcon
        isFavorite={isFavorite}
        isAnimating={isAnimating}
        onAnimationEnd={handleAnimationEnd}
      />
    </button>
  );
};
