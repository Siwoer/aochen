export default function ContactItem({ icon, title, button, isLast }) {
  return (
    <div
      className={`
        relative
        flex
        h-[220px]
        flex-col
        items-center
        justify-center
        ${!isLast ? "border-r border-gray-300" : ""}
      `}>
      {/* icon */}

      <div
        className="
          flex
          h-14
          w-14
          items-center
          justify-center
          rounded-full
          border
          border-red-600
        ">
        <img
          src={icon}
          alt={title}
          className="
            h-7
            w-7
            object-contain
          "
        />
      </div>

      {/* title */}

      <h3
        className="
          mt-5
          text-[20px]
          font-light
          text-gray-700
        ">
        {title}
      </h3>

      {/* button */}

      <button
        className="
          mt-6
          bg-red-600
          px-6
          py-2
          text-[15px]
          font-bold
          text-white
          transition-all
          duration-300
          hover:-translate-y-1
        ">
        {button}
      </button>
    </div>
  );
}
