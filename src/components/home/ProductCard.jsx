"use client";

export default function ProductCard({ title, image, description }) {
  return (
    <div
      className="
      group
      relative
      flex
      aspect-square
      w-[360px]
      flex-col
      items-center
      text-center
      ">
      {/* 左上圆 */}
      <div
        className="
    pointer-events-none
    absolute
    left-[-35px]
    top-[-35px]
    h-[420px]
    w-[420px]
    rounded-full
    border
    border-gray-950
    opacity-0
    transition-opacity
    duration-500
    group-hover:opacity-100
  "
      />

      {/* 右下圆 */}
      <div
        className="
    pointer-events-none
    absolute
    right-[-40px]
    bottom-[-40px]
    h-[420px]
    w-[420px]
    rounded-full
    border
    border-gray-300
    opacity-0
    transition-opacity
    duration-500
    group-hover:opacity-100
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
        pt-20
        ">
        {/* icon */}

        <img
          src={image}
          alt={title}
          className="
          h-20
          mb-8
          "
        />

        {/* title */}

        <h3
          className="
          text-3xl
          font-bold
          text-gray-800
          mb-5
          ">
          {title}
        </h3>

        {/* description */}

        <p
          className="
          max-w-xs
          text-sm
          leading-7
          text-gray-500
          ">
          {description}
        </p>

        {/* arrow */}

        <div
          className="
          mt-auto
          mb-14
          text-3xl
          text-red-600
          opacity-0
          transition-opacity
          duration-500
          group-hover:opacity-100
          ">
          →
        </div>
      </div>
    </div>
  );
}
