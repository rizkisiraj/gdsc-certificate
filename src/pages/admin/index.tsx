import { type NextPage } from "next";
import SEOHead from "~/components/header/SEOheader";
import { useSession } from "next-auth/react";
import AdminLayout from "~/layouts/admin.layout";

const AdminIndexPage: NextPage = () => {
  const { data } = useSession();

  return (
    <>
      <AdminLayout>
        <SEOHead />

        <div className="flex min-h-[80vh] w-full flex-col items-center justify-center gap-y-2 ">
          <h1 className="font-semibold">Selamat Datang</h1>
          <span className="text-lg">{data?.user.name}</span>
        </div>
      </AdminLayout>
    </>
  );
};

export default AdminIndexPage;
