import { PublicRoute, RequireAuth } from "@/app/providers";
import {
  AuthPage,
  FavoritesPage,
  GenrePage,
  MainPage,
  MovieDetailPage,
  NotFoundPage,
  PopularMoviesPage,
  PopularTVPage,
  SearchPage,
  TVDetailPage,
} from "@/pages";
import type { RouteProps } from "react-router-dom";

export enum AppRoutes {
  MAIN = "main",
  MOVIE_DETAIL = "movie_detail",
  TV_DETAIL = "tv_detail",
  GENRE = "movies_genre",
  AUTH = "auth",
  FAVORITES = "favorites",
  SEARCH = "search",
  POPULAR_TV = "tv",
  POPULAR_MOVIES = "movies",
  NOT_FOUND = "not_found",
}

export const RoutePath: Record<AppRoutes, string> = {
  [AppRoutes.MAIN]: "/",
  [AppRoutes.MOVIE_DETAIL]: "/movie/:movieId",
  [AppRoutes.TV_DETAIL]: "/tv/:tvId",
  [AppRoutes.GENRE]: "/genres/:genreId",
  [AppRoutes.AUTH]: "/auth",
  [AppRoutes.FAVORITES]: "/favorites",
  [AppRoutes.SEARCH]: "/search",
  [AppRoutes.POPULAR_TV]: "/tv",
  [AppRoutes.POPULAR_MOVIES]: "/movies",
  [AppRoutes.NOT_FOUND]: "*",
};

export const routeConfig: Record<AppRoutes, RouteProps> = {
  [AppRoutes.MAIN]: {
    path: RoutePath.main,
    element: <MainPage />,
  },
  [AppRoutes.MOVIE_DETAIL]: {
    path: RoutePath.movie_detail,
    element: <MovieDetailPage />,
  },
  [AppRoutes.TV_DETAIL]: {
    path: RoutePath.tv_detail,
    element: <TVDetailPage />,
  },
  [AppRoutes.GENRE]: {
    path: RoutePath.movies_genre,
    element: <GenrePage />,
  },
  [AppRoutes.AUTH]: {
    path: RoutePath.auth,
    element: (
      <PublicRoute>
        <AuthPage />
      </PublicRoute>
    ),
  },
  [AppRoutes.FAVORITES]: {
    path: RoutePath.favorites,
    element: (
      <RequireAuth>
        <FavoritesPage />
      </RequireAuth>
    ),
  },
  [AppRoutes.SEARCH]: {
    path: RoutePath.search,
    element: <SearchPage />,
  },
  [AppRoutes.POPULAR_TV]: {
    path: RoutePath.tv,
    element: <PopularTVPage />,
  },
  [AppRoutes.POPULAR_MOVIES]: {
    path: RoutePath.movies,
    element: <PopularMoviesPage />,
  },
  [AppRoutes.NOT_FOUND]: {
    path: RoutePath[AppRoutes.NOT_FOUND],
    element: <NotFoundPage />,
  },
};

export const RouteBuilder = {
  main: () => RoutePath[AppRoutes.MAIN],
  movieDetail: (movieId: number) => `/movie/${movieId}`,
  tvDetail: (tvId: number) => `/tv/${tvId}`,
  genre: (genreId: number) => `/genres/${genreId}`,
  auth: () => RoutePath[AppRoutes.AUTH],
  favorites: () => RoutePath[AppRoutes.FAVORITES],
  search: (query: string) => `/search?query=${encodeURIComponent(query)}`,
  popularMovies: () => RoutePath[AppRoutes.POPULAR_MOVIES],
  popularTv: () => RoutePath[AppRoutes.POPULAR_TV],
};
