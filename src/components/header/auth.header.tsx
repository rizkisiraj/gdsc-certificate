import { signOut, useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";

const HeaderAuth: React.FC<{
  NAV_MENU: { id: string; href: string; label: string }[];
}> = ({ NAV_MENU }) => {
  const { data } = useSession();

  return (
    <header className="sticky top-0 z-50 mx-auto flex w-full max-w-screen-xl justify-between bg-white p-3 shadow-md">
      <Link href="/" className="relative h-12 w-52">
        <Image
          src={"/images/gdsc-uii-logo.webp"}
          alt="logo"
          className="object-contain"
          fill
        />
      </Link>

      <div className="ml-auto flex">
        <nav>
          <ul className="flex h-full items-center justify-center">
            {NAV_MENU.map((m) => (
              <li key={m.id} className="flex h-full items-center p-2 pr-4">
                <Link href={m.href}>{m.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="flex items-center">
        <div className="relative h-10 w-10 overflow-hidden rounded-full">
          <Image
            className="object-contain"
            src={
              data?.user.image ??
              "https://dafunda.com/wp-content/uploads/2022/12/Alasan-Kenapa-Bocchi-The-Rock-Jadi-Anime-Komedi-Terbaik.jpg"
            }
            alt="profile"
            fill
          />
        </div>

        <button
          className="rounded-full bg-white/10 px-4 py-3 font-semibold text-slate-700 no-underline transition hover:bg-white/20"
          onClick={() => void signOut({ callbackUrl: "/" })}
        >
          keluar
        </button>
      </div>
    </header>
  );
};

export default HeaderAuth;
