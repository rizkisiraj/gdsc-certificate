// @ts-nocheck
'use client'

import { type NextPage } from "next";
import { api } from "~/utils/api";
import SEOHead from "~/components/header/SEOheader";
import React, { useState } from "react";
import { useRouter } from "next/router";
import Loading from "~/components/loading/loading";
import ErrorDefault from "~/components/error/error";
import MainLayout from "~/layouts/main.layout";
import PaperCertificate from "~/components/certificate/paper.certificate";
import PdfViewer from "~/components/pdfviewer/pdfviewer";
import QRCode from "react-qr-code";
import { FaExternalLinkAlt } from "react-icons/fa";
import ModalPdf from "~/components/modal/modalPdf";
import Image from "next/image";
import printToLocalDate from "~/libs/dateFormater";
import { useSession } from "next-auth/react";

const generateLink = (certificate: any) => {
    return `https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=${certificate.name}&organizationId=78716310&issueYear=2024&issueMonth=04&certId=${certificate.id}&certUrl=${process.env.NEXT_PUBLIC_CERT_URL}${certificate.id}`
}

const CertificateUserPage: NextPage = () => {
  const router = useRouter();
  const { data } = useSession()
  const { id } = router.query;
  const certificate = api.certificate.getById.useQuery(
    { id: String(id) },
    {
      enabled: id != null,
    }
  );
  const [open, setOpen] = useState(false)

  return (
    <>
      <MainLayout>
        <SEOHead />

        <div className="flex min-h-[80vh] w-full flex-col items-center gap-y-4 pt-8">
          <span className="text-center text-4xl font-semibold">Sertifikat</span>

          {certificate.isLoading && <Loading />}
          {certificate.isError && <ErrorDefault />}

          {certificate.isSuccess && (
            <div className="w-full pb-8 mx-auto">
              <div className="w-full bg-slate-200 flex items-center justify-center p-8">
              <div className="relative p-4 rounded bg-blue-400 w-full max-w-[400px]">
              <div className="absolute top-0 left-0 w-full h-full p-4 rounded z-30">
                {
                  certificate.data.pdflink && (<div className="group bg-black/0 hover:bg-black/70 w-full h-full transition-all flex items-center justify-center">
                  <button onClick={() => setOpen(true)} className="block group-hover:opacity-100 opacity-0 text-white">Klik untuk lihat penuh</button>
                  </div>)
                }
                </div>
                <PdfViewer certificateLink={certificate.data.pdflink} />
              </div>
              </div>
              <div className="flex w-full mt-8 md:px-8 gap-8">
                <div className="flex-1">
                  <h2 className="font-bold md:text-2xl text-xl mb-4">{certificate.data.Event.name}</h2>
                  <div className="text-base" dangerouslySetInnerHTML={{
                  __html: certificate.data.Event.description ?? "Tidak Ada deskripsi",
                }}>
                  </div>
                </div>
                <div>
                <div className="flex flex-col items-center gap-8 border border-slate-300 p-6 rounded-md">
                  <div>
                  <Image width={100} height={100} src={certificate.data.User?.image ?? "https://placehold.co/100"} alt="image profile" className="rounded-full mx-auto mb-4" />
                  <p className="font-semibold text-lg">{certificate.data.User?.name ?? 'Not Issued'}</p>        
                  </div>
                  <div className="text-center">
                    <h3 className="text-sm">ID</h3>
                    <p className="text-base font-semibold">{certificate.data.id}</p>
                  </div>
                  <div className="text-center">
                    <h3 className="text-sm">Diberikan pada</h3>
                    <p className="text-base font-semibold">{printToLocalDate(certificate.data.createdAt)}</p>
                  </div>
                  <hr className="w-full h-[2px] bg-slate-300" />
                  <div className="flex flex-col items-center gap-y-2">
                    <QRCode
                      className="h-24 w-24"
                      value={`${id}`}
                    />
                  </div>
                </div>
                {
                   data?.user.id === certificate.data.User?.id && <a href={generateLink(certificate.data)} className="flex gap-2 w-full p-2 uppercase bg-blue-500 text-white text-sm justify-center items-center rounded mt-4">Tambahkan ke linkedin <FaExternalLinkAlt /></a>
                }
                </div>
              </div>
            </div>
          )}
        </div>
      </MainLayout>
      <ModalPdf open={open} pdfLink={certificate.data?.pdflink ?? ''} onCloseModal={() => setOpen(false)}/>
    </>
  );
};

export default CertificateUserPage;
