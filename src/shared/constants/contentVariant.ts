export const CONTENT_VARIANT = {
  MOVIE: "movie",
  TV: "tv",
} as const;

export type ContentVariant =
  (typeof CONTENT_VARIANT)[keyof typeof CONTENT_VARIANT];
