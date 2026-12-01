import { generatePath } from "react-router-dom";

export enum AppRoutes {
  MAIN = "main",
  AUTH = "auth",
  POPULAR_TV = "tv",
  SEARCH = "search",
  GENRE = "movies_genre",
  NOT_FOUND = "not_found",
  TV_DETAIL = "tv_detail",
  FAVORITES = "favorites",
  POPULAR_MOVIES = "movies",
  MOVIE_DETAIL = "movie_detail",
}

export const RoutePath: Record<AppRoutes, string> = {
  [AppRoutes.MAIN]: "/",
  [AppRoutes.AUTH]: "/auth",
  [AppRoutes.NOT_FOUND]: "*",
  [AppRoutes.SEARCH]: "/search",
  [AppRoutes.POPULAR_TV]: "/tv",
  [AppRoutes.TV_DETAIL]: "/tv/:tvId",
  [AppRoutes.FAVORITES]: "/favorites",
  [AppRoutes.POPULAR_MOVIES]: "/movies",
  [AppRoutes.GENRE]: "/genres/:genreId",
  [AppRoutes.MOVIE_DETAIL]: "/movie/:movieId",
};

export const RouteBuilder = {
  main: () => RoutePath[AppRoutes.MAIN],

  movieDetail: (movieId: number) =>
    generatePath(RoutePath[AppRoutes.MOVIE_DETAIL], {
      movieId: String(movieId),
    }),

  tvDetail: (tvId: number) =>
    generatePath(RoutePath[AppRoutes.TV_DETAIL], {
      tvId: String(tvId),
    }),

  genre: (genreId: number) =>
    generatePath(RoutePath[AppRoutes.GENRE], {
      genreId: String(genreId),
    }),

  auth: () => RoutePath[AppRoutes.AUTH],

  favorites: () => RoutePath[AppRoutes.FAVORITES],

  search: (query: string) =>
    `${RoutePath[AppRoutes.SEARCH]}?query=${encodeURIComponent(query)}`,

  popularMovies: () => RoutePath[AppRoutes.POPULAR_MOVIES],

  popularTv: () => RoutePath[AppRoutes.POPULAR_TV],
};
