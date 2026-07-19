"use client";

import { useState } from "react";
import ApplicationItem from "./ApplicationItem";
import { applications } from "@/data/application";

export default function Application() {
  const [active, setActive] = useState(0);

  const currentApplication = applications[active];
  return (
    <section
      className="
        relative
        min-h-screen
        overflow-hidden
        py-32
      ">
      {/* Background title */}

      <h2
        className="
          absolute
          left-10
          top-[-20px]
          text-[180px]
          font-black
          tracking-wide
          text-gray-100
          select-none
        ">
        APPLICATION
      </h2>

      <div
        className="
          relative
          z-10
          mx-auto
          grid
          max-w-7xl
          grid-cols-2
          gap-20
          px-10
        ">
        {/* Left content */}

        <div>
          {/* title */}

          <h2
            className="
              text-5xl
              font-bold
              text-gray-900
            ">
            APPLICATION
          </h2>

          {/* red line */}

          <div
            className="
              mt-8
              h-2
              w-24
              bg-red-600
            "
          />

          {/* description */}

          <p
            className="
              mt-10
              max-w-xl
              text-lg
              leading-8
              text-gray-500
            ">
            Aocheng&apos;s product line finds diverse applications: fuel monitoring and transmission
            for trucking firms, refueling for agricultural vehicles, and fuel transfer in heavy-duty
            vehicles within the construction and mining sectors. Furthermore, these versatile
            solutions are designed to excel in their respective applications, meeting the unique
            demands of each scenario with precision and reliability.
          </p>

          {/* application list */}

          <div
            className="
              mt-10
              grid
              grid-cols-2
              gap-y-8
            ">
            {applications.map((item, index) => (
              <ApplicationItem
                key={item.id}
                {...item}
                active={index === active}
                onClick={() => {
                  setActive(index);
                }}
              />
            ))}
          </div>

          {/* quote */}

          <a
            href="#"
            className="
              group
              mt-20
              flex
              items-center
              gap-4
              text-xl
              font-bold
              text-red-600
            ">
            <span>GET A QUOTE</span>

            <span
              className="
                transition-transform
                duration-300
                group-hover:translate-x-2
              ">
              ❯❯
            </span>
          </a>
        </div>

        {/* Right image */}

        <div
          className="
            relative
            flex
            items-start
            justify-end
          ">
          {/* red background */}

          <div
            className="
              absolute
              top-20
              left-0
              h-[60%]
              w-[90%]
              bg-red-600
            "
          />

          {/* image */}

          <img
            src={currentApplication.image}
            alt={currentApplication.title}
            className="
relative
z-10
w-[90%]
object-cover
transition-opacity
duration-500
"
          />
        </div>
      </div>
    </section>
  );
}
