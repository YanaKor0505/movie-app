export const MOVIE_CARD_VARIANT = {
  SLIDER: "slider",
  CATALOG: "catalog",
  SEARCH: "search",
} as const;

export type MovieCardVariant =
  (typeof MOVIE_CARD_VARIANT)[keyof typeof MOVIE_CARD_VARIANT];
