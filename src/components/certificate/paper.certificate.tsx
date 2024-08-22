import React, { useRef } from "react";
import QRCode from "react-qr-code";
import { useReactToPrint } from "react-to-print";
import styled from "styled-components";
import { env } from "~/env.mjs";

const A4 = styled.div`
  box-sizing: border-box;
  /* box-shadow: 0 0 0.1cm 0.1cm rgba(0, 0, 0, 0.1); */
  /* border: 1px solid black; */
  background-color: salmon;

  div#a4 {
    background: skyblue;
    height: 20cm;
    width: 29.7cm;
    display: flex;
    margin: 0 auto;
    /* margin-bottom: 0.5cm; */
    /* border: 1px solid black; */
    box-sizing: border-box;
    /* box-shadow: 0 0 0.1cm 0.1cm rgba(0, 0, 0, 0.1); */
  }

  div#event {
    display: none;
  }

  @media print {
    body,
    div#a4 {
      margin: 0;
      box-shadow: 0;
    }

    div#a4 {
      height: 20.98cm;
      width: 29.7cm;
    }

    div#event {
      display: flex;
    }

    @page {
      size: landscape;
    }
  }
`;

const PaperCertificate: React.FC<{
  certificateName: string;
  userName: string;
  eventName: string;
  id: string;
}> = ({ eventName, id, certificateName, userName }) => {
  const componentRef = useRef<HTMLDivElement | null>(null);
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  return (
    <div className="flex flex-col">
      <A4 ref={componentRef}>
        <div
          id="a4"
          className="flex h-full w-full flex-col items-center justify-center gap-6 bg-sky-300 p-5"
        >
          <div className="mb-auto">
            <h1 className="text-3xl font-semibold">{certificateName}</h1>
          </div>

          <div>
            <span>Untuk: </span>
            <span>{userName}</span>
          </div>

          <div className="mb-auto">
            <span>Kegiatan: </span>
            <span>{eventName}</span>
          </div>

          <div className="flex w-full justify-end ">
            <div className="flex flex-col items-center gap-y-2">
              <QRCode
                className="h-20 w-20"
                value={`${env.NEXT_PUBLIC_CERT_URL}${id}`}
              />
              <span className="text-xs">{id}</span>
            </div>
          </div>
        </div>

        <div id="event">
          <div>Nama kegiatan</div>
        </div>
      </A4>

      <button className="mx-auto mt-9" onClick={handlePrint}>
        Cetak
      </button>
    </div>
  );
};

export default PaperCertificate;
