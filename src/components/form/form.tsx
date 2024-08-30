// @ts-nocheck

import { type HTMLInputTypeAttribute } from "react";
import { twMerge } from "tailwind-merge";
import { boolean } from "zod";

const Input: React.FC<{
  label: string;
  name: string;
  className?: string;
  disabled?: boolean;
  type: HTMLInputTypeAttribute;
  defaultValue?: any;
}> = ({ className, label, name, type, disabled = false, defaultValue }) => (
  <label className={twMerge("flex flex-col", className)}>
    <span className="mb-2">{label}</span>
    <input
      defaultValue={defaultValue}
      type={type}
      disabled={disabled}
      name={name}
      className="rounded-md py-2 px-3"
    />
  </label>
);

export { Input };
