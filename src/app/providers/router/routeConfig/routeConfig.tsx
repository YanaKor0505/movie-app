import { type RouteProps } from "react-router-dom";
import {
  MainPage,
  AuthPage,
  GenrePage,
  SearchPage,
  TVDetailPage,
  NotFoundPage,
  PopularTVPage,
  FavoritesPage,
  MovieDetailPage,
  PopularMoviesPage,
} from "@/pages";
import { AppRoutes, RoutePath } from "@/shared";
import { PublicRoute } from "../PublicRoute";
import { RequireAuth } from "../RequireAuth";

export const routeConfig: Record<AppRoutes, RouteProps> = {
  [AppRoutes.MAIN]: {
    path: RoutePath[AppRoutes.MAIN],
    element: <MainPage />,
  },
  [AppRoutes.MOVIE_DETAIL]: {
    path: RoutePath[AppRoutes.MOVIE_DETAIL],
    element: <MovieDetailPage />,
  },
  [AppRoutes.TV_DETAIL]: {
    path: RoutePath[AppRoutes.TV_DETAIL],
    element: <TVDetailPage />,
  },
  [AppRoutes.GENRE]: {
    path: RoutePath[AppRoutes.GENRE],
    element: <GenrePage />,
  },
  [AppRoutes.AUTH]: {
    path: RoutePath[AppRoutes.AUTH],
    element: (
      <PublicRoute>
        <AuthPage />
      </PublicRoute>
    ),
  },
  [AppRoutes.FAVORITES]: {
    path: RoutePath[AppRoutes.FAVORITES],
    element: (
      <RequireAuth>
        <FavoritesPage />
      </RequireAuth>
    ),
  },
  [AppRoutes.SEARCH]: {
    path: RoutePath[AppRoutes.SEARCH],
    element: <SearchPage />,
  },
  [AppRoutes.POPULAR_TV]: {
    path: RoutePath[AppRoutes.POPULAR_TV],
    element: <PopularTVPage />,
  },
  [AppRoutes.POPULAR_MOVIES]: {
    path: RoutePath[AppRoutes.POPULAR_MOVIES],
    element: <PopularMoviesPage />,
  },
  [AppRoutes.NOT_FOUND]: {
    path: RoutePath[AppRoutes.NOT_FOUND],
    element: <NotFoundPage />,
  },
};
