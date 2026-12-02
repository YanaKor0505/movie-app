import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide, type SwiperClass } from "swiper/react";
import styles from "./Slider.module.scss";
import type { SwiperOptions } from "swiper/types";
import type { ReactNode } from "react";

import "swiper/css";
import "swiper/css/navigation";

type SliderProps<T> = {
  items: T[];
  renderSlide: (item: T) => ReactNode;
  getKey: (item: T) => string | number;
  effect?: SwiperOptions["effect"];
  className?: string;
} & Omit<SwiperOptions, "modules" | "navigation" | "onSlideChange"> & {
    onSlideChange?: (swiper: SwiperClass) => void;
  };

export function Slider<T>({
  items,
  renderSlide,
  className,
  getKey,
  onSlideChange,
  effect = "slide",
  ...swiperProps
}: SliderProps<T>) {
  return (
    <div className={styles.slider}>
      <Swiper
        navigation
        effect={effect}
        className={className}
        modules={[Navigation]}
        onSlideChange={onSlideChange}
        {...swiperProps}
      >
        {items.map((item) => (
          <SwiperSlide key={getKey(item)}>{renderSlide(item)}</SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
