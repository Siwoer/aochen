"use client";

import { useEffect, useState } from "react";
export default function Solution() {
  const images = ["/images/home/solution/solution-1.jpg", "/images/home/solution/solution-2.jpg"];

  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveImage((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);
  return (
    <section
      className="
          py-32
          text-center
        ">
      {/* top */}
      <div
        className="
            mx-auto
            max-w-7xl
            px-10
          ">
        <h2
          className="
              text-[72px]
              leading-[1.15]
              font-impact
            italic
              font-black
              text-black
            ">
          <span className="text-red-600">MASTER</span> YOUR FLUID HANDLING NEEDS
          <br />
          WITH <span className="text-red-600">OUR SOLUTIONS!</span>
        </h2>

        <p
          className="
              mx-auto
              mt-8
              max-w-5xl
              text-xl
              leading-8
              text-gray-500
            ">
          Our vision is to lead the world in fluid technology, setting the
          <br />
          benchmark for excellence in this field.
        </p>
      </div>
      {/* bottom */}
      <div
        className="
    relative
    mx-auto
    mt-24
    max-w-7xl
    px-10
  ">
        <div
          className="
      grid
      grid-cols-2
      gap-20
      items-center
    ">
          {/* left image */}

          <div
            className="
    relative
    h-[720px]
  ">
            {/* red background */}

            <div
              className="
      absolute
      left-[0px]
      bottom-0
      h-[95%]
      w-[100%]
      bg-red-600
    "
            />

            {/* image */}

            <div
              className="
      absolute
      right-[40px]
      top-0
      z-10
      h-[650px]
      w-[100%]
      overflow-hidden
    ">
              {images.map((image, index) => (
                <img
                  key={image}
                  src={image}
                  alt="Solution"
                  className={`
            absolute
            inset-0
            h-full
            w-full
            object-cover
            transition-opacity
            duration-1000

            ${activeImage === index ? "opacity-100" : "opacity-0"}

          `}
                />
              ))}
            </div>

            {/* dots */}

            <div
              className="
      absolute
      bottom-[-45px]
      left-[45%]
      z-20
      flex
      gap-4
    ">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImage(index)}
                  className={`
            h-3
            w-3
            rounded-full

            transition-all

            ${activeImage === index ? "bg-red-600 scale-125" : "bg-gray-300"}

          `}
                />
              ))}
            </div>
          </div>

          {/* right content */}

          <div
            className="
        relative
        text-left
      ">
            {/* background title */}

            <h3
              className="
          absolute
          -top-48
          -left-10
          whitespace-nowrap
          text-[120px]
          font-impact
          italic
          text-gray-100
          select-none
        ">
              INNOVATION &
              <br />
              SOLUTION
            </h3>

            {/* title */}

            <h2
              className="
          relative
          z-10
          -top-24
          text-black
          text-[72px]
              leading-[1.15]
        ">
              INNOVATION &
              <br />
              <span className="text-red-600">SOLUTION</span>
            </h2>

            {/* description */}

            <p
              className="
          relative
          z-10
          mt-8
          max-w-xl
          text-lg
          leading-8
          text-gray-500
        ">
              Each product underlines our passion for excellence. We blend intuitive designs with
              robust construction, ensuring seamless operation even in demanding environments. As we
              forge ahead, "Fluid Handling Innovation" remains our guiding star, propelling us to
              create solutions that elevate efficiency, reliability, and safety across all fluid
              handling applications. Discover the difference of innovation with Aocheng.
            </p>

            {/* button */}

            <a
              href="#"
              className="
          group
          mt-10
          inline-flex
          items-center
          gap-3
          text-lg
          font-bold
          text-red-600
          transition-transform
          duration-300
          hover:-translate-y-2
        ">
              <span>EXPLORE</span>

              <span> ❯❯</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
