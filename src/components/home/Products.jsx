import ProductCard from "./ProductCard";
import { products } from "@/data/products";

export default function Products() {
  return (
    <section
      className="
relative
py-32
overflow-hidden
">
      {/* 背景文字 */}

      <h2
        className="
absolute
top-0
left-20
text-[200px]
font-black
text-gray-100
">
        PRODUCT
      </h2>

      <div
        className="
relative
z-10
max-w-7xl
mx-auto
px-10
">
        {/* 标题 */}

        <div
          className="
flex
items-start
gap-16
mb-20
">
          <div>
            <h2
              className="
text-5xl
font-bold
">
              PRODUCTS
            </h2>

            <div
              className="
mt-8
h-2
w-24
bg-red-600
"
            />
          </div>

          <p
            className="
text-xl
text-gray-700
mt-5
">
            We are the leading manufacturer and wholesaler of
            <span className="text-red-600"> fuel dispenser and fuel transfer pump</span>
          </p>
        </div>

        {/* 产品 */}

        <div
          className="
flex
items-center
justify-between
">
          {products.map((item) => (
            <ProductCard key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
