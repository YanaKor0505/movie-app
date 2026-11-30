export const favoritesKeys = {
  all: ["favorites"] as const,
  list: (userId: string | undefined) =>
    [...favoritesKeys.all, "list", userId] as const,
};
