import { useQuery } from "@tanstack/react-query";
import { moviesApi } from "../../api";
import type { ContentType } from "../types";

type Props = {
  contentType: ContentType;
  contentId: number;
};

export const useContentCredits = ({ contentType, contentId }: Props) => {
  return useQuery({
    ...moviesApi.getCreditsQueryOptions({ contentType, contentId }),
  });
};
