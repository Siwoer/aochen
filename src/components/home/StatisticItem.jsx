export default function StatisticItem({ number, title, description }) {
  return (
    <div
      className="
   text-center
   text-white
   ">
      <div
        className="
   flex
   items-center
   justify-center
   gap-5
   ">
        <span
          className="
   text-8xl
   font-black
   text-red-600
   ">
          {number}
        </span>

        <span
          className="
   text-2xl
   font-bold
   leading-tight
   ">
          {title}
        </span>
      </div>

      <p
        className="
mt-5
h-16
max-w-xs
text-lg
leading-8
text-gray-300
">
        {description}
      </p>
    </div>
  );
}
