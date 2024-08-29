import Image from "next/image";

const ErrorDefault = () => {
  return (
    <div className="flex items-center flex-col justify-center p-8 text-xl text-red-600 bg-red-100 rounded-lg">
        <Image src="/images/waduh.png" alt="error placeholder" width={300} height={300} className="block mb-4"/>
        <h2 className="uppercase font-bold mb-2 text-4xl">Waduh</h2>
        <p>Data yang kamu cari tidak ditemukan</p>
    </div>
  );
};

export default ErrorDefault;
