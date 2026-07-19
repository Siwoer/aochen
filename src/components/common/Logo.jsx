import Image from "next/image";

export default function Logo() {
  return (
    <div className="-translate-y-1">
      <Image src="/images/home/logo.webp" alt="Aocheng" width={180} height={60} priority />
    </div>
  );
}
