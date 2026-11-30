import { supabase } from "@/shared";
import type { FavoriteInput } from "../model";
import type { ContentType } from "../../movies";

// Получение авторизованного пользователя
const getCurrentUser = async () => {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) throw error;

  if (!user) {
    throw new Error("Для работы с избранным необходимо авторизоваться.");
  }

  return user;
};

export const favoritesApi = {
  // Получение избранных фильмов
  getFavorites: async (): Promise<FavoriteInput[]> => {
    const { data, error } = await supabase
      .from("favorites")
      .select("content_id, content_type")
      .order("created_at", { ascending: false });

    if (error) {
      throw error;
    }

    return data.map((favorite) => ({
      contentId: favorite.content_id,
      contentType: favorite.content_type as ContentType,
    }));
  },

  // Добавление фильма в избранное
  addFavorite: async ({ contentId, contentType }: FavoriteInput) => {
    const user = await getCurrentUser();

    const { error } = await supabase.from("favorites").insert({
      user_id: user.id,
      content_id: contentId,
      content_type: contentType,
    });

    if (error) {
      throw error;
    }
  },

  // Удаление фильма из избранного
  removeFavorite: async ({ contentId, contentType }: FavoriteInput) => {
    const user = await getCurrentUser();

    const { error } = await supabase
      .from("favorites")
      .delete()
      .eq("user_id", user.id)
      .eq("content_id", contentId)
      .eq("content_type", contentType);

    if (error) throw error;
  },
};
