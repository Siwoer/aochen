export default function FooterColumn({ title, links }) {
  return (
    <div>
      <h3
        className="
          text-[24px]
          text-white
        ">
        {title}
      </h3>

      <div
        className="
          mt-3
          h-[3px]
          w-10
          bg-red-600
        "
      />

      <ul className="mt-8 space-y-5">
        {links.map((item, index) => (
          <li
            key={item}
            className={`
        cursor-pointer
        text-base
        text-gray-400
        transition-colors
        hover:text-red-500
        ${index !== links.length - 1 ? "whitespace-nowrap" : ""}
      `}>
            - {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
