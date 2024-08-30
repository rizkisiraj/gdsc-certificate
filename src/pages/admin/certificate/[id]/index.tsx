'use client'

import { type NextPage } from "next";
import SEOHead from "~/components/header/SEOheader";
import AdminLayout from "~/layouts/admin.layout";
import { api } from "~/utils/api";
import { type FormEventHandler, useState, useMemo, useEffect } from "react";
import Select, { type MultiValue } from "react-select";
import { PutObjectCommand, S3Client, DeleteObjectCommand } from "@aws-sdk/client-s3";
import { v4 as uuidv4 } from "uuid"

import { Input } from "~/components/form/form";
import { useRouter } from "next/router";
import Link from "next/link";
import Loading from "~/components/loading/loading";
import ErrorDefault from "~/components/error/error";
import 'react-responsive-modal/styles.css';
import Modal from "react-responsive-modal";
import { unknown } from "zod";
import ModalPdf from "~/components/modal/modalPdf";

const AdminCertificateEditPage: NextPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const editCertificate = api.certificate.editCert.useMutation()
  const certificate = api.certificate.getById.useQuery(
    { id: String(id) },
    {
      enabled: id != null,
    },
  );
  const [isOpen, setIsOpen] = useState(false)

  const onOpenModal = () => setIsOpen(true)
  const onCloseModal = () => setIsOpen(false)

  useEffect(() => {
    setIsValiduntil(!certificate.data?.validUntil)
  },[certificate.data?.validUntil])

  const allMember = api.member.getAllIdAndName.useQuery();
  const allEvent = api.event.getAllIdAndName.useQuery();
  const [isValidUntil, setIsValiduntil] = useState(true);
  const [userId, setUserId] = useState<
    {
      label: string | null;
      value: string;
    }
  | null>({ label: null, value: '' });

  const [file, setFile] = useState<File | null | undefined>(null);

  const Bucket = process.env.NEXT_PUBLIC_AWS_BUCKET_NAME;
  const s3 = new S3Client({
    region: process.env.NEXT_PUBLIC_AWS_REGION,
    credentials: {
      accessKeyId: process.env.NEXT_PUBLIC_AWS_ACCESS_KEY_ID as string,
      secretAccessKey: process.env.NEXT_PUBLIC_AWS_SECRET_ACCESS_KEY as string,
    },
  });

  const handleUploadLocalFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (!e.target.files) return;
    setFile(e.target.files[0]);
  };

  const handleDeleteFile = async (filename: string) => {
    if(!filename) {
      return
    }

    const deleteS3 = new DeleteObjectCommand({
      Bucket,
      Key: filename,
    })

    try {
      await s3.send(deleteS3);
    } catch (e) {
      console.error(e);
    }
  }

  const handleUploadS3 = async () => {
    if (!file) return '';
    const ext = file?.name.split(".").at(-1);
    const uid = uuidv4().replace(/-/g, "");
    const fileName = `${uid}${ext ? "." + ext : ""}`;

    try {
      const uploadToS3 = new PutObjectCommand({
        Bucket,
        Key: fileName,
        Body: file,
        ACL: 'public-read',
        ContentDisposition: 'inline',
        ContentType: 'application/pdf'
      });
      await s3.send(uploadToS3);

      const fileUrl = `https://${Bucket ?? ''}.s3.${process.env.NEXT_PUBLIC_AWS_REGION ?? ''}.amazonaws.com/${fileName ?? ''}`;
      console.log('File uploaded to:', fileUrl);
      return fileUrl
    } catch (error) {
      console.error(error);
    }
  };

  const membersOptionMemo = useMemo(() => {
    if (allMember.data == null) return [];
    const allMemberDummy = allMember.data.map((m) => ({ label: m.name, value: m.id }));
    return [...allMemberDummy];
  }, [allMember.data]);

  const eventOptionMemo = useMemo(() => {
    if (allEvent.data == null) return [];
    return allEvent.data.map((m) => ({ label: m.name, value: m.id }));
  }, [allEvent.data]);

  // eslint-disable-next-line @typescript-eslint/no-misused-promises
  const onSubmit: FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);

    const fileUrl = await handleUploadS3();

    const data = {
      id: certificate.data?.id ?? '',
      name: String(form.get("cert_name")),
      eventId: String(form.get("event_id")),
      userId: certificate.data?.userId ?? String(form.get("user_id")),
      validUntil: form.get("valid_until") ? String(form.get("valid_until")) : null,
      pdfLink: fileUrl
    };

    if(!data.id) {
      throw new Error("Certificate ID is required.");
      return
    }

    console.log(data);

    editCertificate
      .mutateAsync(data)
      .then(() => {
        alert('berhasil');
        void router.push("/admin/certificate/")
      })
      .catch((e: unknown) => {
        console.error(e);
        alert("gagal")
      })
  };

  return (
    <>
      <AdminLayout>
        <SEOHead />

        {certificate.isLoading && <Loading />}
          {certificate.isError && <ErrorDefault />}

        {certificate.isSuccess && (<div className="flex min-h-[80vh] w-full flex-col items-center justify-center gap-y-2 ">
          <div className="mt-5 flex w-full grow flex-col">
            <form
              onSubmit={onSubmit}
              method="post"
              className="flex flex-col gap-y-2"
            >
              <Input
                defaultValue={certificate.data.name}
                label={"Nama Sertifikat"}
                name={"cert_name"}
                type={"text"}
              />
              <div className="flex gap-3">
                <div className="flex flex-col">
                  <label htmlFor="kadaluarsa">Kadaluarsa</label>
                  <input
                    defaultChecked={certificate.data.validUntil ? true : false}
                    type="checkbox"
                    name="isValidUntil"
                    id="kadaluarsa"
                    className="my-auto inline-flex"
                    onChange={(e) => {
                      setIsValiduntil(!e.target.checked);
                    }}
                  />
                </div>
                <Input
                  label={"Waktu Kadaluarsa"}
                  name={"valid_until"}
                  type={"date"}
                  className="w-full"
                  disabled={isValidUntil}
                  defaultValue={"2024-08-28"}
                />
              </div>

              <div>
                <label>
                  <span>Pengguna</span>
                  <Select
                    defaultValue={{label: certificate.data.User?.name, value: 'sadasdasd'}}
                    isDisabled={certificate.data.userId ? true : false}
                    options={membersOptionMemo}
                    name="user_id"
                  />
                </label>
              </div>

              <div>
                <label>
                  <span>Sertifikat</span>
                  <br />
                  <input
                type="file"
                accept=".pdf"
                onChange={handleUploadLocalFile}
              />
                </label>
                <button type="button" className="block" disabled={certificate.data.pdflink ? false : true} onClick={onOpenModal}>{certificate.data.pdflink ? 'Cek file sebelumnya' : 'Belum ada file yang dipublish' }</button>
            </div>

              <div>
                <label>
                  <span>Acara</span>
                  <Select defaultValue={{label: certificate.data.Event.name, value: certificate.data.Event.id}} options={eventOptionMemo} name="event_id" />
                </label>
              </div>

              <button type="submit" className="mx-auto w-fit underline">
                Edit
              </button>
            </form>
          </div>
          <div className="flex gap-2">
            <span>Atau</span>
            <Link href="/admin/certificate/claim" className="hover:underline">
              Klaim dengan QR
            </Link>
          </div>
        </div>)}
      </AdminLayout>
      <ModalPdf key={certificate.data?.pdflink} onCloseModal={onCloseModal} open={isOpen} pdfLink={certificate.data?.pdflink ?? ''} />
    </>
  );
};
export default AdminCertificateEditPage;
