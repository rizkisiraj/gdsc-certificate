'use client'

import { type NextPage } from "next";
import { api } from "~/utils/api";
import SEOHead from "~/components/header/SEOheader";
import React from "react";
import { useRouter } from "next/router";
import Loading from "~/components/loading/loading";
import ErrorDefault from "~/components/error/error";
import MainLayout from "~/layouts/main.layout";
import PaperCertificate from "~/components/certificate/paper.certificate";
import PdfViewer from "~/components/pdfviewer/pdfviewer";
import QRCode from "react-qr-code";

const CertificateUserPage: NextPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const certificate = api.certificate.getById.useQuery(
    { id: String(id) },
    {
      enabled: id != null,
    }
  );

  return (
    <>
      <MainLayout>
        <SEOHead />

        <div className="flex min-h-[80vh] w-full flex-col items-center gap-y-4 pt-8">
          <span className="text-center text-4xl font-semibold">Sertifikat</span>

          {certificate.isLoading && <Loading />}
          {certificate.isError && <ErrorDefault />}

          {certificate.isSuccess && (
            <div className="w-full max-w-[700px] pb-8 mx-auto">
              <div className="bg-blue-400 p-8 w-full">
                <PdfViewer />
              </div>
              <div className="flex w-full mt-8 justify-between items-center">
                <p>Download</p>
                <div className="flex flex-col items-center gap-y-2">
                  <QRCode
                    className="h-40 w-40"
                    value={`${process.env.NEXT_PUBLIC_CERT_URL}${id}`}
                  />
                  <span className="text-xs">{id}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* <div className="flex h-auto w-full bg-slate-400">
          <div>Nama kegiatan</div>
          <div>Profil Peserta</div>
        </div> */}
      </MainLayout>
    </>
  );
};

export default CertificateUserPage;
