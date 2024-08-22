import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useCallback, useEffect } from "react";
import { twMerge } from "tailwind-merge";
import Footer from "~/components/footer/footer";
import HeaderAuth from "~/components/header/auth.header";
import Loading from "~/components/loading/loading";
import quicksand from "~/fonts/quicksand";

const NAV_MENU = [
  { id: "1", href: "/admin/", label: "Dashboard" },
  { id: "2", href: "/admin/event", label: "Acara" },
  { id: "3", href: "/admin/member", label: "Member" },
  { id: "4", href: "/admin/certificate", label: "Sertifikat" },
  { id: "5", href: "/admin/setting", label: "Pengaturan" },
];

interface Props {
  className?: string;
  children: React.ReactNode;
}

const AdminLayout: React.FC<Props> = ({ className, children }) => {
  const router = useRouter();

  const { data, status } = useSession({
    required: true,
    onUnauthenticated() {
      return router.replace("/");
    },
  });

  // TODO buat halaman not admin
  const redirectNonAdmin = useCallback(() => {
    void router.replace("/");
  }, [router]);

  useEffect(() => {
    if (status == "authenticated") {
      if (data.user.role != "admin") {
        return () => redirectNonAdmin();
      }
    }
  }, [data, redirectNonAdmin, status]);

  if (status == "loading") {
    return <Loading />;
  }

  return (
    <>
      <HeaderAuth NAV_MENU={NAV_MENU} />

      <main
        className={twMerge(
          `relative mx-auto h-auto w-full max-w-screen-xl grow overflow-y-visible bg-slate-300 py-3 px-6 text-slate-800 ${quicksand.className}`,
          className
        )}
      >
        {children}
      </main>
      <Footer />
    </>
  );
};
export default AdminLayout;
