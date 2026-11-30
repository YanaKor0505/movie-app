import { useQuery } from "@tanstack/react-query";
import { moviesApi } from "../../api";
import type { ContentType } from "../types";

type Props = {
  contentType: ContentType;
  contentId: number;
};

export const useContentVideos = ({ contentType, contentId }: Props) => {
  return useQuery({
    ...moviesApi.getVideosQueryOptions({ contentType, contentId }),
  });
};
