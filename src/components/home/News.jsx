import NewsSlider from "./NewSlider";

export default function News() {
  return (
    <section
      className="
relative
py-24
overflow-hidden
">
      {/* bottom background */}

      <div
        className="
    absolute
    left-0
    bottom-0
    h-[45%]
    w-full
    bg-[url('/images/home/news/bg.webp')]
    bg-cover
    bg-center
  "></div>

      <div
        className="
relative
z-10
mx-auto
max-w-7xl
px-10

">
        {/* header */}

        <div
          className="
    relative
  ">
          {/* background text */}

          <h3
            className="
      absolute
      -top-16
      left-[-40px]
      text-[140px]
      font-impact
      italic
      text-gray-100
      whitespace-nowrap
      select-none
    ">
            NEWS
          </h3>

          {/* top row */}

          <div
            className="
  relative
  z-10
  flex
  items-end
  justify-between
">
            {/* title */}

            <h2
              className="
    text-[64px]
    font-impact
    italic
    text-gray-900
  ">
              NEWS
            </h2>

            {/* view more */}

            <a
              className="
    text-xl
    font-bold
    text-red-600
    cursor-pointer
  ">
              VIEW MORE ❯❯
            </a>
          </div>

          {/* red line */}

          <div
            className="
  mt-8
  ml-auto
  h-[3px]
  w-[55%]
  bg-red-600
"
          />

          {/* subtitle */}

          <p
            className="
  mt-6
  text-xl
  text-gray-500
">
            Fuel Dispensing Equipment Manufacturer
          </p>
        </div>

        {/* cards */}

        <NewsSlider />
      </div>
    </section>
  );
}
