"use client";

import { useEffect, useState } from "react";
import { solutionImages } from "@/data/solution";

export default function SolutionSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % solutionImages.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className="
        relative
        h-[550px]
        w-full
      ">
      {/* red background */}

      <div
        className="
          absolute
          left-0
          bottom-0
          h-[80%]
          w-[90%]
          bg-red-600
        "
      />

      {/* image */}

      <div
        className="
          relative
          z-10
          h-[500px]
          w-[85%]
          overflow-hidden
        ">
        {solutionImages.map((item, index) => (
          <img
            key={item.id}
            src={item.image}
            alt="solution"
            className={`
                absolute
                inset-0
                h-full
                w-full
                object-cover

                transition-opacity
                duration-700

                ${index === active ? "opacity-100" : "opacity-0"}

              `}
          />
        ))}
      </div>

      {/* dots */}

      <div
        className="
          absolute
          bottom-[-45px]
          left-0
          flex
          gap-3
        ">
        {solutionImages.map((item, index) => (
          <button
            key={item.id}
            onClick={() => setActive(index)}
            className={`
                h-3
                w-3
                rounded-full

                transition-all

                ${index === active ? "bg-red-600 scale-125" : "bg-gray-300"}

              `}
          />
        ))}
      </div>
    </div>
  );
}
