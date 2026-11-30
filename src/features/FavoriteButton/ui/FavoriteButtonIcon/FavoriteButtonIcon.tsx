import { HeartIcon } from "@/shared";
import clsx from "clsx";
import styles from "./FavoriteButtonIcon.module.scss";

type Props = {
  isFavorite: boolean;
  isAnimating: boolean;
  onAnimationEnd: () => void;
};

export const FavoriteButtonIcon = ({
  isFavorite,
  isAnimating,
  onAnimationEnd,
}: Props) => {
  return (
    <HeartIcon
      className={clsx(isAnimating && styles.pulse)}
      size={23}
      strokeWidth={1.8}
      fill={isFavorite ? "currentColor" : "none"}
      onAnimationEnd={onAnimationEnd}
    />
  );
};
