import { useState } from "react";
import {
  useAddFavorite,
  useFavorites,
  useRemoveFavorite,
  type ContentType,
} from "@/entities";

type Props = {
  contentId: number;
  contentType: ContentType;
};

export const useFavoriteButton = ({ contentId, contentType }: Props) => {
  const { data: favorites = [], isLoading } = useFavorites();

  const addFavorite = useAddFavorite();
  const removeFavorite = useRemoveFavorite();

  const [isAnimating, setIsAnimating] = useState(false);

  const isFavorite = favorites.some(
    (favorite) =>
      favorite.contentId === contentId && favorite.contentType === contentType,
  );

  const handleClick = () => {
    if (isFavorite) {
      removeFavorite.mutate({ contentId, contentType });
    } else {
      addFavorite.mutate(
        { contentId, contentType },
        {
          onSuccess: () => {
            setIsAnimating(true);
          },
        },
      );
    }
  };

  const handleAnimationEnd = () => {
    setIsAnimating(false);
  };

  const isPending = addFavorite.isPending || removeFavorite.isPending;

  return {
    isLoading,
    isPending,
    isFavorite,
    isAnimating,
    handleClick,
    handleAnimationEnd,
  };
};
