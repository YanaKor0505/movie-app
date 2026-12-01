import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide, type SwiperClass } from "swiper/react";
import styles from "./Slider.module.scss";

import "swiper/css";
import "swiper/css/navigation";
import type { ReactNode } from "react";
import type { SwiperOptions } from "swiper/types";

type SliderProps<T> = {
  items: T[];
  renderSlide: (item: T) => ReactNode;
  getKey: (item: T) => string | number;
  loop?: boolean;
  speed?: number;
  className?: string;
  spaceBetween?: number;
  centeredSlides?: boolean;
  slideToClickedSlide?: boolean;
  effect?: SwiperOptions["effect"];
  slidesPerView?: number | "auto";
  onSlideChange?: (swiper: SwiperClass) => void;
};

export function Slider<T>({
  items,
  renderSlide,
  getKey,
  loop,
  speed,
  className,
  spaceBetween = 30,
  centeredSlides = false,
  slideToClickedSlide,
  effect = "slide",
  slidesPerView = 5,
  onSlideChange,
}: SliderProps<T>) {
  return (
    <div className={styles.slider}>
      <Swiper
        navigation
        loop={loop}
        speed={speed}
        effect={effect}
        className={className}
        modules={[Navigation]}
        spaceBetween={spaceBetween}
        onSlideChange={onSlideChange}
        slidesPerView={slidesPerView}
        centeredSlides={centeredSlides}
        slideToClickedSlide={slideToClickedSlide}
      >
        {items.map((item) => (
          <SwiperSlide key={getKey(item)}>{renderSlide(item)}</SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
