import StatisticItem from "./StatisticItem";
import { statistics } from "@/data/statistics";

export default function Statistics() {
  return (
    <section
      className="
relative
h-[450px]
bg-cover
bg-center
"
      style={{
        backgroundImage: "url('/images/home/statistics-bg.webp')",
      }}>
      <div
        className="
relative
z-10
mx-auto
flex
h-full
max-w-7xl
items-center
justify-between
px-10
">
        {statistics.map((item) => (
          <StatisticItem key={item.title} {...item} />
        ))}
      </div>
    </section>
  );
}
