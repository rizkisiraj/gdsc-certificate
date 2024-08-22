import Image from "next/image";
import Link from "next/link";

const HeaderMain = () => {
  return (
    <header className="sticky top-0 left-0 right-0 z-50 mx-auto flex w-full max-w-screen-xl items-center justify-between border-b-2 bg-white bg-inherit pt-4 print:hidden">
      <Link href="/" className="relative h-16 w-72">
        <Image
          src={"/images/gdsc-uii-logo.webp"}
          alt="logo"
          className="object-contain"
          fill
        />
      </Link>

      <nav>
        <ul className="flex items-center text-base underline gap-x-4">
          <li>
            <Link href="/event" className="relative">
              Acara
            </Link>
          </li>
          <li>
            <Link href="/certificate" className="relative h-16 w-72">
              Sertifikat
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default HeaderMain;
