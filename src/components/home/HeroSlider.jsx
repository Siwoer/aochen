"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import { heroSlides } from "@/data/hero";

export default function HeroSlider() {
  return (
    <Swiper
      modules={[Pagination]}
      autoplay={{
        delay: 5000,
        disableOnInteraction: false,
      }}
      pagination={{
        clickable: true,
      }}
      loop
      className="h-screen">
      {heroSlides.map((slide) => (
        <SwiperSlide key={slide.image}>
          <section
            className="
              relative
              h-screen
              bg-cover
              bg-center
            "
            style={{
              backgroundImage: `url(${slide.image})`,
            }}>
            {/* 图片遮罩 */}
            <div
              className="
                absolute
                inset-0
                bg-black/20
              "
            />

            {/* 内容区域 */}
            <div
              className="
                relative
                z-10
                flex
                h-full
                flex-col
                items-center
                justify-center
                translate-y-10
              ">
              {/* 标题 */}
              <h1
                className="
                  text-6xl
                  md:text-7xl
                  font-black
                  text-red-600
                  uppercase
                  drop-shadow-lg
                ">
                {slide.title}
              </h1>

              {/* Read More按钮 */}
              <a
                href="#"
                className="
    group
    relative
    mt-12
    flex
    items-center
    gap-4
    px-4
    py-1
    text-lg
    font-bold
    text-white
    
  ">
                {/* 左边竖线 */}
                <span
                  className="
      absolute
      left-0
      top-1
      h-7
      w-[2px]
      bg-red-600
    "
                />

                {/* 右边竖线 */}
                <span
                  className="
                  absolute
                  right-0
                  top-1
                  h-0
                  w-[2px]
                  bg-red-600
                  transition-all
                  duration-500
                  delay-500
                  group-hover:h-7
    "
                />

                {/* 上边短线 */}
                <span
                  className="
                  absolute
                  top-0
                  left-1/2
                  h-[2px]
                  w-0
                  -translate-x-1/2
                  bg-red-600
                  transition-all
                  duration-500
                  group-hover:w-36
    "
                />

                {/* 下边短线 */}
                <span
                  className="
      absolute
      left-1/2
      bottom-0
      h-[2px]
      w-36
      -translate-x-1/2
      bg-red-600
    "
                />
                <span>READ MORE</span>
                <span>+</span>
              </a>
            </div>
          </section>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
