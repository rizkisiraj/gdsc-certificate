import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { twMerge } from "tailwind-merge";
import Footer from "~/components/footer/footer";
import HeaderAuth from "~/components/header/auth.header";
import Loading from "~/components/loading/loading";
import quicksand from "~/fonts/quicksand";

const NAV_MENU = [
  { id: "1", href: "/me/", label: "Dashboard" },
  { id: "2", href: "/me/certificate", label: "Sertifikat" },
];

interface Props {
  className?: string;
  children: React.ReactNode;
}

const UserLayout: React.FC<Props> = ({ className, children }) => {
  const router = useRouter();

  const { status } = useSession({
    required: true,
    onUnauthenticated() {
      return router.replace("/");
    },
  });

  if (status == "loading") {
    return <Loading />;
  }

  return (
    <>
      <HeaderAuth NAV_MENU={NAV_MENU} />

      <main
        className={twMerge(
          `relative mx-auto h-auto w-full max-w-screen-xl grow overflow-y-visible bg-slate-200 text-slate-800 ${quicksand.className}`,
          className
        )}
      >
        {children}
      </main>
      <Footer />
    </>
  );
};
export default UserLayout;
