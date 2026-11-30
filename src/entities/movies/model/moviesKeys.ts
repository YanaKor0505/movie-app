import type { ContentType } from "./types";

export const moviesKeys = {
  all: ["movies"] as const,

  popular: () => [...moviesKeys.all, "popular"] as const,

  popularPreview: () => [...moviesKeys.popular(), "preview"] as const,

  search: (query: string) => [...moviesKeys.all, "search", query] as const,

  tv: {
    all: ["tv"] as const,

    popular: () => [...moviesKeys.tv.all, "popular"] as const,

    season: (tvId: number, seasonNumber: number) =>
      [...moviesKeys.tv.all, tvId, "season", seasonNumber] as const,
  },

  content: {
    all: ["content"] as const,

    detail: (contentType: ContentType, contentId: number) =>
      [...moviesKeys.content.all, contentType, contentId] as const,

    genres: (contentType: ContentType) =>
      [...moviesKeys.content.all, contentType, "genres"] as const,

    genre: (contentType: ContentType, genreId: number) =>
      [...moviesKeys.content.all, contentType, "genre", genreId] as const,

    credits: (contentType: ContentType, contentId: number) =>
      [
        ...moviesKeys.content.detail(contentType, contentId),
        "credits",
      ] as const,

    videos: (contentType: ContentType, contentId: number) =>
      [...moviesKeys.content.detail(contentType, contentId), "videos"] as const,

    reviews: (contentType: ContentType, contentId: number) =>
      [
        ...moviesKeys.content.detail(contentType, contentId),
        "reviews",
      ] as const,

    similar: (contentType: ContentType, contentId: number) =>
      [
        ...moviesKeys.content.detail(contentType, contentId),
        "similar",
      ] as const,
  },

  ratings: (movieId: number) => ["movie", movieId, "ratings"] as const,
};
