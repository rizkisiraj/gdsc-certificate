import { type NextPage } from "next";
import SEOHead from "~/components/header/SEOheader";
import { useState, type FormEventHandler } from "react";
import MainLayout from "~/layouts/main.layout";
import TextGDSC from "~/components/gdsc/text.gdsc";
import { api } from "~/utils/api";
import Loading from "~/components/loading/loading";
import ErrorDefault from "~/components/error/error";
import PaperCertificate from "~/components/certificate/paper.certificate";
import { animated, useSpring } from "@react-spring/web";

const CertificatePage: NextPage = () => {
  const [firstVisible, setFirstVisible] = useState(false);
  const [certId, setCertId] = useState<null | string>(null);

  const { x } = useSpring({
    from: { x: 0 },
    x: firstVisible ? 1 : 0,
    config: { duration: 500 },
  });

  const certificate = api.certificate.getById.useQuery(
    { id: String(certId) },
    {
      enabled: certId != null,
      onSuccess() {
        setFirstVisible(true);
      },
    }
  );

  const onsSubmit: FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const id = String(form.get("cert_id"));
    setCertId(id);
  };

  return (
    <>
      <MainLayout>
        <SEOHead />

        <div className="flex min-h-[80vh] w-full flex-col items-center justify-center gap-y-4 py-8">
          <form
            onSubmit={onsSubmit}
            method="get"
            className="flex flex-col items-center justify-center gap-y-5"
          >
            <span className="text-center text-4xl font-semibold">
              Cek <TextGDSC /> Sertifikat
            </span>
            <div className="group flex overflow-hidden rounded-full border-2 border-slate-400 bg-white p-1">
              <label className=" flex gap-2">
                <input
                  type="text"
                  name="cert_id"
                  autoComplete="off"
                  className="min-w-[300px] p-2 px-2 pl-5 outline-none md:min-w-[500px] "
                  placeholder="ID Sertifikat"
                />
              </label>
              <button
                type="submit"
                className="rounded-full bg-gdsc-blue p-3 text-white duration-300 hover:bg-opacity-90"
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
                    d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                  />
                </svg>
              </button>
            </div>
          </form>

          <animated.div
            style={{
              opacity: x.to({ range: [0, 0.5, 1], output: [0, 0, 1] }),
              scale: x.to({
                range: [0, 0.5, 1],
                output: [0, 0.5, 1],
              }),
            }}
            className=""
          >
            <div className="">
              {certificate.isLoading && certId && <Loading />}
              {certificate.isError && <ErrorDefault />}

              {certificate.isSuccess && (
                <>
                  <PaperCertificate
                    certificateName={certificate.data.name}
                    userName={certificate.data.User.name ?? "-"}
                    eventName={certificate.data.Event.name}
                    id={certificate.data.id}
                  />
                </>
              )}
            </div>
          </animated.div>
        </div>
      </MainLayout>
    </>
  );
};

export default CertificatePage;
