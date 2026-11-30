import { infiniteQueryOptions, queryOptions } from "@tanstack/react-query";
import {
  moviesKeys,
  type ContentCreditsDto,
  type ContentDetailDto,
  type ContentListDto,
  type ContentReviewsDto,
  type ContentType,
  type MovieGenresDto,
  type MovieRatingsDto,
  type MoviesDto,
  type MovieVideosDto,
  type MultiSearchDto,
  type TvSeasonDetailDto,
  type TvShowsDto,
} from "../model";

const TMDB_BASE_URL = "https://api.themoviedb.org/3/";
export const TMDB_LANGUAGE = "ru-RU";

// Общие настройки запросов к TMDB
const tmdbRequestOptions = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
  },
};

// Общая обработка HTTP-запросов
const apiRequest = async <T>(
  url: string,
  options: RequestInit = {},
): Promise<T> => {
  const response = await fetch(url, options);

  if (!response.ok) {
    const error = (await response.json().catch(() => null)) as {
      status_message?: string;
    } | null;

    throw new Error(
      error?.status_message ?? `Ошибка запроса: ${response.status}`,
    );
  }

  return response.json() as Promise<T>;
};

// Создание параметров запросов к TMDB
const createTmdbParams = (params: Record<string, string> = {}) => {
  return new URLSearchParams({
    language: TMDB_LANGUAGE,
    ...params,
  });
};

// Запрос к TMDB
const tmdbRequest = <T>(
  endpoint: string,
  params?: URLSearchParams,
): Promise<T> => {
  const query = params?.toString();
  const url = `${TMDB_BASE_URL}${endpoint}${query ? `?${query}` : ""}`;

  return apiRequest<T>(url, tmdbRequestOptions);
};

// Общая логика пагинации
const getNextPageParam = (lastPage: { page: number; total_pages: number }) => {
  return lastPage.page < lastPage.total_pages ? lastPage.page + 1 : undefined;
};

// Убираем дубликаты по id
const getUniqueContent = (pages: ContentListDto[]) => {
  const content = pages.flatMap((page) => page.results);

  return content.filter(
    (item, index, array) =>
      array.findIndex((contentItem) => contentItem.id === item.id) === index,
  );
};

const getUniqueSearchContent = (pages: MultiSearchDto[]) => {
  const content = pages.flatMap((page) => page.results);

  return content.filter(
    (item, index, array) =>
      array.findIndex(
        (contentItem) =>
          contentItem.id === item.id &&
          contentItem.media_type === item.media_type,
      ) === index,
  );
};

export const moviesApi = {
  // Популярные фильмы
  getPopularMovies: ({ page }: { page: number }) => {
    const params = createTmdbParams({
      page: String(page),
    });

    return tmdbRequest<MoviesDto>("movie/popular", params);
  },

  getPopularMoviesInfiniteQueryOptions: () => {
    return infiniteQueryOptions({
      queryKey: moviesKeys.popular(),
      queryFn: ({ pageParam }) =>
        moviesApi.getPopularMovies({ page: pageParam }),
      initialPageParam: 1,
      getNextPageParam,
      select: (result) => getUniqueContent(result.pages),
    });
  },

  getPopularMoviesQueryOptions: () => {
    return queryOptions({
      queryKey: moviesKeys.popularPreview(),
      queryFn: () => moviesApi.getPopularMovies({ page: 1 }),
    });
  },

  // Популярные сериалы
  getPopularTv: ({ page }: { page: number }) => {
    const params = createTmdbParams({
      page: String(page),
    });

    return tmdbRequest<TvShowsDto>("tv/popular", params);
  },

  getPopularTvInfiniteQueryOptions: () => {
    return infiniteQueryOptions({
      queryKey: moviesKeys.tv.popular(),
      queryFn: ({ pageParam }) => moviesApi.getPopularTv({ page: pageParam }),
      initialPageParam: 1,
      getNextPageParam,
      select: (result) => getUniqueContent(result.pages),
    });
  },

  // Детальная информация о фильме или сериале
  getContentById: ({
    contentType,
    contentId,
  }: {
    contentType: ContentType;
    contentId: number;
  }) => {
    const params = createTmdbParams();

    return tmdbRequest<ContentDetailDto>(`${contentType}/${contentId}`, params);
  },

  getContentByIdQueryOptions: ({
    contentType,
    contentId,
  }: {
    contentType: ContentType;
    contentId: number;
  }) => {
    return queryOptions({
      queryKey: moviesKeys.content.detail(contentType, contentId),
      queryFn: () => moviesApi.getContentById({ contentType, contentId }),
    });
  },

  getSearchMovies: ({ query, page }: { query: string; page: number }) => {
    const params = createTmdbParams({
      query,
      include_adult: "false",
      page: String(page),
    });

    return tmdbRequest<MultiSearchDto>("search/multi", params);
  },

  getSearchMoviesInfiniteQueryOptions: ({ query }: { query: string }) => {
    return infiniteQueryOptions({
      queryKey: moviesKeys.search(query),
      queryFn: ({ pageParam }) =>
        moviesApi.getSearchMovies({
          query,
          page: pageParam,
        }),
      initialPageParam: 1,
      getNextPageParam,
      select: (result) => getUniqueSearchContent(result.pages),
      enabled: query.trim().length >= 2,
    });
  },

  // Жанры фильмов и сериалов
  getContentGenres: ({ contentType }: { contentType: ContentType }) => {
    const params = createTmdbParams();

    return tmdbRequest<MovieGenresDto>(`genre/${contentType}/list`, params);
  },

  getContentGenresQueryOptions: ({
    contentType,
  }: {
    contentType: ContentType;
  }) => {
    return queryOptions({
      queryKey: moviesKeys.content.genres(contentType),
      queryFn: () => moviesApi.getContentGenres({ contentType }),
      staleTime: Infinity,
      select: (result) => result.genres ?? [],
    });
  },

  // Контент по жанру
  getContentByGenre: ({
    contentType,
    genreId,
    page,
  }: {
    contentType: ContentType;
    genreId: number;
    page: number;
  }) => {
    const params = createTmdbParams({
      include_adult: "false",
      page: String(page),
      sort_by: "popularity.desc",
      with_genres: String(genreId),
    });

    if (contentType === "movie") {
      params.set("include_video", "false");
    }

    return tmdbRequest<ContentListDto>(`discover/${contentType}`, params);
  },

  getContentByGenreInfiniteQueryOptions: ({
    contentType,
    genreId,
  }: {
    contentType: ContentType;
    genreId: number;
  }) => {
    return infiniteQueryOptions({
      queryKey: moviesKeys.content.genre(contentType, genreId),
      queryFn: ({ pageParam }) =>
        moviesApi.getContentByGenre({
          contentType,
          genreId,
          page: pageParam,
        }),
      initialPageParam: 1,
      getNextPageParam,
      select: (result) => getUniqueContent(result.pages),
    });
  },

  // Актёры и съёмочная группа
  getCredits: ({
    contentType,
    contentId,
  }: {
    contentType: ContentType;
    contentId: number;
  }) => {
    const endpoint = contentType === "tv" ? "aggregate_credits" : "credits";

    const params = createTmdbParams();

    return tmdbRequest<ContentCreditsDto>(
      `${contentType}/${contentId}/${endpoint}`,
      params,
    );
  },

  getCreditsQueryOptions: ({
    contentType,
    contentId,
  }: {
    contentType: ContentType;
    contentId: number;
  }) => {
    return queryOptions({
      queryKey: moviesKeys.content.credits(contentType, contentId),
      queryFn: () => moviesApi.getCredits({ contentType, contentId }),
    });
  },

  // Видео и трейлеры
  getVideos: ({
    contentType,
    contentId,
  }: {
    contentType: ContentType;
    contentId: number;
  }) => {
    const params = createTmdbParams({
      include_video_language: "ru,en,null",
    });

    return tmdbRequest<MovieVideosDto>(
      `${contentType}/${contentId}/videos`,
      params,
    );
  },

  getVideosQueryOptions: ({
    contentType,
    contentId,
  }: {
    contentType: ContentType;
    contentId: number;
  }) => {
    return queryOptions({
      queryKey: moviesKeys.content.videos(contentType, contentId),
      queryFn: () => moviesApi.getVideos({ contentType, contentId }),
    });
  },

  // Рецензии
  getReviews: ({
    contentType,
    contentId,
    page,
  }: {
    contentType: ContentType;
    contentId: number;
    page: number;
  }) => {
    const params = new URLSearchParams({
      page: String(page),
    });

    return tmdbRequest<ContentReviewsDto>(
      `${contentType}/${contentId}/reviews`,
      params,
    );
  },

  getReviewsInfiniteQueryOptions: ({
    contentType,
    contentId,
  }: {
    contentType: ContentType;
    contentId: number;
  }) => {
    return infiniteQueryOptions({
      queryKey: moviesKeys.content.reviews(contentType, contentId),
      queryFn: ({ pageParam }) =>
        moviesApi.getReviews({
          contentType,
          contentId,
          page: pageParam,
        }),
      initialPageParam: 1,
      getNextPageParam,
      select: (result) => result.pages.flatMap((page) => page.results ?? []),
    });
  },

  // Похожие фильмы
  getSimilarContent: ({
    contentType,
    contentId,
    page,
  }: {
    contentType: ContentType;
    contentId: number;
    page: number;
  }) => {
    const params = createTmdbParams({
      page: String(page),
    });

    return tmdbRequest<ContentListDto>(
      `${contentType}/${contentId}/similar`,
      params,
    );
  },

  getSimilarContentInfiniteQueryOptions: ({
    contentType,
    contentId,
  }: {
    contentType: ContentType;
    contentId: number;
  }) => {
    return infiniteQueryOptions({
      queryKey: moviesKeys.content.similar(contentType, contentId),
      queryFn: ({ pageParam }) =>
        moviesApi.getSimilarContent({
          contentType,
          contentId,
          page: pageParam,
        }),
      initialPageParam: 1,
      getNextPageParam,
      select: (result) => getUniqueContent(result.pages),
    });
  },

  // Рейтинги IMDb и Кинопоиска
  getMovieRatings: ({ movieId }: { movieId: number }) => {
    return apiRequest<MovieRatingsDto>(`/api/movie-ratings?movieId=${movieId}`);
  },

  getMovieRatingsQueryOptions: ({ movieId }: { movieId: number }) => {
    return queryOptions({
      queryKey: moviesKeys.ratings(movieId),
      queryFn: () => moviesApi.getMovieRatings({ movieId }),
    });
  },

  // Сезон сериала
  getTvSeason: ({
    tvId,
    seasonNumber,
  }: {
    tvId: number;
    seasonNumber: number;
  }) => {
    const params = createTmdbParams();

    return tmdbRequest<TvSeasonDetailDto>(
      `tv/${tvId}/season/${seasonNumber}`,
      params,
    );
  },

  getTvSeasonQueryOptions: ({
    tvId,
    seasonNumber,
  }: {
    tvId: number;
    seasonNumber: number;
  }) => {
    return queryOptions({
      queryKey: moviesKeys.tv.season(tvId, seasonNumber),
      queryFn: () => moviesApi.getTvSeason({ tvId, seasonNumber }),
    });
  },
};
