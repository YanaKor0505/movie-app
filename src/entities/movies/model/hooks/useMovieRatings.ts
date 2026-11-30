import { useQuery } from "@tanstack/react-query";
import { moviesApi } from "../../api";

type Props = {
  movieId: number;
  enabled?: boolean;
};

export const useMovieRatings = ({ movieId, enabled = true }: Props) => {
  return useQuery({
    ...moviesApi.getMovieRatingsQueryOptions({ movieId }),
    enabled,
  });
};
