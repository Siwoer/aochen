import Container from "@/components/ui/Container";
import Logo from "./Logo";
import HeaderNav from "./HeaderNav";

export default function Header() {
  return (
    <header className="absolute top-0 left-0 z-50 w-full">
      <div className="flex h-24">
        {/* Logo */}
        <div className="flex w-[260px] items-center bg-white px-10">
          <Logo />
        </div>

        {/* Navigation */}
        <div className="flex flex-1 items-center justify-center bg-[#ed1c24]">
          <HeaderNav />
        </div>
      </div>
    </header>
  );
}
