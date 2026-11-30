import { useMutation, useQueryClient } from "@tanstack/react-query";
import { favoritesKeys } from "../favoritesKeys";
import { favoritesApi } from "../../api";

export const useRemoveFavorite = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: favoritesApi.removeFavorite,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: favoritesKeys.all,
      });
    },
  });
};
