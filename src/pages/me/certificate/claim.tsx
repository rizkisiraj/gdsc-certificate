import { type NextPage } from "next";

import SEOHead from "~/components/header/SEOheader";
import MainLayout from "~/layouts/main.layout";
import { api } from "~/utils/api";
import { useRouter } from "next/router";
import dynamic from "next/dynamic";
import { useState } from "react";
import { useSession } from "next-auth/react";

const QrReader = dynamic(
  () => import("react-qr-reader").then((e) => e.QrReader),
  { ssr: false }
);

const MeCertificateClaim: NextPage = () => {
  const router = useRouter();
  const [scanResult, setScanResult] = useState<string | null>(null);
  const { data: user, status } = useSession({ required: true });

  const extractIdFromUrl = (url: string) => {
    const segments = url.split("/");
    return segments[segments.length - 1];
  };

  const certificateId = scanResult ? extractIdFromUrl(scanResult) : null;

  const userCert = api.certificate.checkCertByUserIdAndCertificateId.useQuery(
    { certificateId: String(certificateId), userId: String(user?.user.id) },
    { enabled: certificateId != null && status == "authenticated"}
  );

  // const eventId = userCert.data?.eventId; 

  const event = api.certificate.getById.useQuery(
    { id: String(certificateId) },
    { enabled: certificateId != null }
  );

  const claimCertMutation = api.certificate.claimCert.useMutation({
    onSuccess() {
      void userCert.refetch();
      alert("berhasil");
      void router.push("/me/certificate");
    },
    onError(error) {
      alert(error.message || "Terjadi kesalahan saat klaim sertifikat.");
    },
  });
 
  const certificateName = event.data?.name; 

  const claimCert = () => {
    console.log("UserCert Data:", userCert.data);
    if (userCert.data?.id) {
      return alert("Akun anda sudah mempunyai sertifikat");
    }

    // if (event.data?.isClaimEnable === false) {
    //   return alert("Acara tidak aktif.");
    // }

    const eventId = event.data?.eventId;
    if (!eventId) {
      return alert("Event tidak ditemukan.");
    }

    const certificateName = event.data?.name;
    if (!certificateName) {
      return alert("Nama sertifiklat tidak ditemukan.");
    }

    const validUntil = event.data?.validUntil;
    if (!validUntil) {
      return alert("Batas berlaku sertifikat tidak ditemukan.");
    }

    if (certificateId != null && status == "authenticated") {
      claimCertMutation.mutate({
        id: certificateId,
        name: certificateName,
        eventId: eventId,
        userId: user.user.id,
        validUntil: validUntil,
      });
    }
  };

  return (
    <>
      <MainLayout>
        <SEOHead />

        <div className="flex min-h-[80vh] w-full flex-col gap-y-4">
          <div className="h-fit w-full px-4 pb-5">
            {certificateId == null && <div className="flex justify-center mt-10">Pindai QR Acara</div>}
            <QrReader
              scanDelay={1000}
              onResult={(result, error) => {
                if (!!result) {
                  console.log("file: claim.tsx:50 ~ result:", result);
                  setScanResult(result?.getText());
                }

                if (!!error) {
                  console.info(error);
                }
              }}
              constraints={{ facingMode: "user" }}
              containerStyle={{ width: "100%", height: "100%" }}
            />
          </div>

          {/* {userCert.isLoading && <Loading />} */}
          {userCert.isSuccess && event.isSuccess && (
            <div className="flex flex-col items-center gap-y-5 mb-8">
              <p>{certificateName}</p>

              <div className="flex gap-x-4">
                <button
                  className="rounded-full bg-gdsc-blue py-3 px-10 text-white duration-300 hover:bg-opacity-80"
                  type="button"
                  onClick={claimCert}
                >
                  Klaim
                </button>

                <button
                  className="rounded-full bg-gdsc-red p-3 px-4 text-white duration-300 hover:bg-opacity-80"
                  type="button"
                  onClick={() => {
                    setScanResult(null);
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="h-6 w-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                    />
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>
      </MainLayout>
    </>
  );
};

export default MeCertificateClaim;
