import { useQuery } from "@tanstack/react-query";
import { favoritesKeys } from "../favoritesKeys";
import { useAuth } from "@/app/providers";
import { favoritesApi } from "../../api";

export const useFavorites = () => {
  const { user, isLoading } = useAuth();

  return useQuery({
    queryKey: favoritesKeys.list(user?.id),
    queryFn: favoritesApi.getFavorites,
    enabled: !!user && !isLoading,
  });
};
