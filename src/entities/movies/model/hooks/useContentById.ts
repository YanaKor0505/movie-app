import { useQuery } from "@tanstack/react-query";
import { moviesApi } from "../../api";
import type { ContentType } from "../types";

type Props = {
  contentType: ContentType;
  contentId: number;
};

export const useContentById = ({ contentType, contentId }: Props) => {
  return useQuery(
    moviesApi.getContentByIdQueryOptions({ contentType, contentId }),
  );
};
