import { useMutation, useQueryClient } from "@tanstack/react-query";
import { favoritesKeys } from "../favoritesKeys";
import { favoritesApi } from "../../api";

export const useAddFavorite = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: favoritesApi.addFavorite,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: favoritesKeys.all,
      });
    },
  });
};
