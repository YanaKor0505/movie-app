import { useInfiniteQuery } from "@tanstack/react-query";
import { moviesApi } from "../../api";
import type { ContentType } from "../types";

type Props = {
  contentType: ContentType;
  contentId: number;
};

export const useSimilarContent = ({ contentType, contentId }: Props) => {
  return useInfiniteQuery(
    moviesApi.getSimilarContentInfiniteQueryOptions({
      contentType,
      contentId,
    }),
  );
};
