import { useCallback } from "react";
import type { SwiperClass } from "swiper/react";

type UseSliderPaginationProps = {
  itemsLength: number;
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  onLoadMore: () => void;
  preloadOffset?: number;
};

export const useSliderPagination = ({
  itemsLength,
  hasNextPage,
  isFetchingNextPage,
  onLoadMore,
  preloadOffset = 10,
}: UseSliderPaginationProps) => {
  return useCallback(
    (swiper: SwiperClass) => {
      if (
        hasNextPage &&
        !isFetchingNextPage &&
        swiper.realIndex >= itemsLength - preloadOffset
      ) {
        onLoadMore();
      }
    },
    [itemsLength, hasNextPage, isFetchingNextPage, onLoadMore, preloadOffset],
  );
};
