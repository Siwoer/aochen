"use client";

export default function ApplicationItem({ id, title, active, onClick }) {
  return (
    <div
      onClick={onClick}
      className="
        group
        cursor-pointer
        w-fit
      ">
      <div
        className={`
          flex
          items-center
          gap-1
          text-xl
          transition-colors
          duration-300

          ${active ? "text-red-600" : "text-gray-800"}

        `}>
        <span>{id}.</span>

        <span>{title}</span>
      </div>

      {/* active underline */}

      <div
        className={`
          mt-1
          h-[2px]
          bg-red-600
          transition-all
          duration-300

          ${active ? "w-full" : "w-0 group-hover:w-full"}

        `}
      />
    </div>
  );
}
