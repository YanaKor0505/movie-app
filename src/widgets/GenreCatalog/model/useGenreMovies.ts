import { useQuery } from "@tanstack/react-query";
import { moviesApi } from "@/entities";
import { CONTENT_VARIANT, FEATURED_GENRES } from "@/shared";
import { useState } from "react";

export const useGenreMovies = () => {
  const [showAllGenres, setShowAllGenres] = useState(false);

  const {
    data: genres,
    isPending,
    isError,
  } = useQuery(
    moviesApi.getContentGenresQueryOptions({
      contentType: CONTENT_VARIANT.MOVIE,
    }),
  );

  // Получаем первые пять жанров в нужном нам порядке
  const initialGenres = FEATURED_GENRES.map(({ id }) =>
    genres?.find((genre) => genre.id === id),
  ).filter((genre) => genre !== undefined);

  // Если нажали кнопку — показываем весь список
  const displayedGenres = showAllGenres ? genres : initialGenres;

  return {
    genres,
    isError,
    isPending,
    showAllGenres,
    displayedGenres,
    setShowAllGenres,
  };
};
