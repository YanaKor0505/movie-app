import { useQuery } from "@tanstack/react-query";
import { moviesApi } from "../../api";

type Props = {
  tvId: number;
  seasonNumber: number;
  enabled?: boolean;
};

export const useTvSeason = ({ tvId, seasonNumber, enabled = true }: Props) => {
  return useQuery({
    ...moviesApi.getTvSeasonQueryOptions({ tvId, seasonNumber }),
    enabled,
  });
};
