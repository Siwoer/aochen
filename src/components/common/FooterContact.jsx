export default function FooterContact({ title, info }) {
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

      <div className="mt-8 space-y-2 ">
        {info.map((item) => (
          <div
            key={item.text}
            className="
              flex
              items-start
              gap-5
            ">
            <img src={item.icon} className="mt-1 h-8 w-8" alt="" />

            <p
              className="
                text-sm
                leading-8
                text-gray-400
              ">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
