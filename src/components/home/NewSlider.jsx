"use client";

import { useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";

import NewsCard from "./NewsCard";
import { newsList } from "@/data/news";

export default function NewsSlider() {
  const [swiper, setSwiper] = useState(null);

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div
      className="
      relative
      mt-24
      ">
      <Swiper
        modules={[Navigation]}
        slidesPerView={3}
        spaceBetween={40}
        loop={true}
        onSwiper={(swiper) => {
          setSwiper(swiper);
        }}
        onSlideChange={(swiper) => {
          setActiveIndex(swiper.realIndex);
        }}
        navigation={{
          nextEl: ".news-next",
          prevEl: ".news-prev",
        }}>
        {newsList.map((item) => (
          <SwiperSlide key={item.id}>
            <NewsCard {...item} />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* left arrow */}

      <div
        className="
        news-prev
        absolute
        left-[-70px]
        top-1/2
        z-20
        -translate-y-1/2
        cursor-pointer
        text-6xl
        text-red-600
        ">
        ‹
      </div>

      {/* right arrow */}

      <div
        className="
        news-next
        absolute
        right-[-70px]
        top-1/2
        z-20
        -translate-y-1/2
        cursor-pointer
        text-6xl
        text-red-600
        ">
        ›
      </div>

      {/* custom dots */}

      <div
        className="
        mt-12
        flex
        justify-center
        gap-3
        ">
        {Array.from({
          length: newsList.length,
        }).map((_, index) => (
          <button
            key={index}
            onClick={() => {
              swiper?.slideToLoop(index);
            }}
            className={`
              
              h-3
              w-3
              rounded-full
              transition-all
              
              ${activeIndex === index ? "bg-red-600 scale-125" : "bg-gray-300"}

              `}
          />
        ))}
      </div>
    </div>
  );
}
