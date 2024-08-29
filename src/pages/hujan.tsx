"use client";

import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { Fragment, useState } from "react";
import { v4 as uuidv4 } from "uuid"
import ErrorDefault from "~/components/error/error";

export default function Hujan() {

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

  const handleUploadS3 = async (e: any) => {
    if (!file) return;
    e.preventDefault();
    const ext = file?.name.split(".").at(-1);
    const uid = uuidv4().replace(/-/g, "");
    const fileName = `${uid}${ext ? "." + ext : ""}`;

    try {
      const uploadToS3 = new PutObjectCommand({
        Bucket,
        Key: fileName,
        Body: file,
        ACL: 'public-read'
      });
      await s3.send(uploadToS3);

      const fileUrl = `https://${Bucket}.s3.${process.env.NEXT_PUBLIC_AWS_REGION}.amazonaws.com/${fileName}`;
      console.log('File uploaded to:', fileUrl);
    } catch (error) {
      console.error(error);
    }
  };

    return (
      <Fragment>
      <div>
        <ErrorDefault />
      </div>
    </Fragment>
    )
}