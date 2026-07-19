import FooterColumn from "./FooterColumn";
import FooterContact from "./FooterContact";

import { footerLinks, contactInfo } from "@/data/footer";

export default function Footer() {
  return (
    <footer
      className="
      relative
      overflow-hidden
      text-white
    ">
      {/* background */}
      <div
        className="
  absolute
  inset-0
">
        <img
          src="/images/home/footer/bg.jpg"
          className="
    h-full
    w-full
    object-cover
  "
          alt=""
        />
      </div>

      <div
        className="
        absolute
        inset-0
        bg-[url('/images/footer/bg.webp')]
        bg-cover
        bg-center
        opacity-15
      "
      />

      <div
        className="
        relative
        z-10
        mx-auto
        max-w-[1400px]
        px-10
        py-24
      ">
        <div
          className="
          grid
          grid-cols-[200px_1fr_1fr_1fr_1.3fr]
          gap-20
        ">
          {/* 左边先占位 */}
          <div
            className="
  relative
  flex
  flex-col
">
            {/* logo */}

            <img
              src="/images/home/footer/logo.webp"
              alt="Aocheng"
              className="
    w-[220px]
  "
            />

            {/* social */}

            <div
              className="
    mt-5
    flex
    gap-3
  ">
              <a
                href="#"
                className="
      flex
      h-10
      w-10
      items-center
      justify-center
      rounded-full
      bg-red-600
      transition-all
      duration-300
      hover:-translate-y-1
      hover:bg-white
    ">
                <img src="/images/home/footer/link-1.png" className="h-10 w-10" alt="" />
              </a>

              <a
                href="#"
                className="
      flex
      h-10
      w-10
      items-center
      justify-center
      rounded-full
      bg-red-600
      transition-all
      duration-300
      hover:-translate-y-1
      hover:bg-white
    ">
                <img src="/images/home/footer/link-2.png" className="h-10 w-10" alt="" />
              </a>

              <a
                href="#"
                className="
      flex
      h-10
      w-10
      items-center
      justify-center
      rounded-full
      bg-red-600
      transition-all
      duration-300
      hover:-translate-y-1
      hover:bg-white
    ">
                <img src="/images/home/footer/link-3.png" className="h-10 w-10" alt="" />
              </a>
            </div>

            {/* divider */}

            <div
              className="
    absolute
    right-[-40px]
    top-0
    h-full
    w-px
    bg-white/20
  "
            />
          </div>
          {footerLinks.map((item) => (
            <FooterColumn key={item.title} title={item.title} links={item.links} />
          ))}

          <FooterContact title="CONTACT" info={contactInfo} />
        </div>
      </div>
    </footer>
  );
}
