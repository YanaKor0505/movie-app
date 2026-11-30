import { useCallback, useRef } from "react";

type Props = {
  onLoadMore: () => void;
};

export const useInfiniteScroll = ({ onLoadMore }: Props) => {
  const cursorRef = useIntersection(onLoadMore);

  return { cursorRef };
};

function useIntersection(onIntersect: () => void) {
  const unsubscribe = useRef(() => {});

  return useCallback(
    (el: HTMLDivElement | null) => {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((intersection) => {
          if (intersection.isIntersecting) {
            onIntersect();
          }
        });
      });

      if (el) {
        observer.observe(el);
        unsubscribe.current = () => observer.disconnect();
      } else {
        unsubscribe.current();
      }
    },
    [onIntersect],
  );
}
