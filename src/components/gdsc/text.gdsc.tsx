import { twMerge } from "tailwind-merge";

const TextGDSC: React.FC<{ id?: string; className?: string }> = ({
  className,
  id,
}) => (
  <div className={twMerge(`inline-flex font-black`, className)} id={id}>
    <span className=" text-gdsc-blue">G</span>
    <span className=" text-gdsc-red">D</span>
    <span className=" text-gdsc-yelow">S</span>
    <span className=" text-gdsc-green">C</span>
  </div>
);

export default TextGDSC;
