export default function NewsCard({ image, date, title, description }) {
  return (
    <div
      className="
        flex
        h-[580px]
        w-[350px]
        flex-col
        bg-white
        shadow-sm
        ">
      {/* image */}

      <div
        className="
          relative
          h-[260px]
          shrink-0
          overflow-hidden
          ">
        <img
          src={image}
          alt={title}
          className="
            h-full
            w-full
            object-cover
            "
        />

        {/* date */}

        <div
          className="
            absolute
            right-0
            top-0
            bg-red-600
            px-5
            py-3
            text-sm
            text-white
            ">
          📅 {date}
        </div>
      </div>

      {/* content */}

      <div
        className="
          flex
          flex-1
          flex-col
          p-7
          ">
        {/* title */}

        <h3
          className="
            min-h-[56px]
            text-xl
            font-bold
            leading-7
            text-gray-800
            ">
          {title}
        </h3>

        {/* description */}

        <p
          className="
            mt-5
            min-h-[96px]
            line-clamp-4
            text-base
            leading-6
            text-gray-500
            ">
          {description}
        </p>
      </div>

      {/* button */}

      <div
        className="
          shrink-0
          border-t
          py-5
          text-center
          font-medium
          text-red-600
          ">
        READ MORE ❯❯
      </div>
    </div>
  );
}
