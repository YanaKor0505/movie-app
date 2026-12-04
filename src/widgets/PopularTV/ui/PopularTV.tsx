import { MovieCard } from "@/entities";
import { CatalogLayout, MOVIE_CARD_VARIANT, QueryState } from "@/shared";
import { usePopularTv } from "../model";

export const PopularTV = () => {
  const { tvShows, isError, isPending, cursorRef, isFetchingNextPage } =
    usePopularTv();

  if (isPending) {
    return <QueryState status="loading" />;
  }

  if (isError) {
    return <QueryState status="error" message="Ошибка загрузки сериалов" />;
  }

  return (
    <CatalogLayout
      title="Популярные сериалы"
      cursorRef={cursorRef}
      isFetchingNextPage={isFetchingNextPage}
    >
      {tvShows?.map((tvShow) => (
        <MovieCard
          key={tvShow.id}
          movie={tvShow}
          variant={MOVIE_CARD_VARIANT.CATALOG}
        />
      ))}
    </CatalogLayout>
  );
};
