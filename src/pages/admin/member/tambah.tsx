import { type NextPage } from "next";
import SEOHead from "~/components/header/SEOheader";
import { useSession } from "next-auth/react";
import AdminLayout from "~/layouts/admin.layout";
import { api } from "~/utils/api";
import { useMemo } from "react";
import { type Event } from "@prisma/client";
import { type Column } from "react-table";
import printToLocalDate from "~/libs/dateFormater";
import Link from "next/link";
import Table from "~/components/table/table";

const AdminMemberTambahtPage: NextPage = () => {
  return (
    <>
      <AdminLayout>
        <SEOHead />

        <div className="flex min-h-[80vh] w-full flex-col items-center justify-center gap-y-2 ">
          <div className="mt-5 flex w-full grow flex-col">
            <form method="post">
              <button type="submit" className="underline">
                Tambah
              </button>
            </form>
          </div>
        </div>
      </AdminLayout>
    </>
  );
};

export default AdminMemberTambahtPage;
