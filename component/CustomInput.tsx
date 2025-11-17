import React from "react";

interface Props {
  type: string;
  value?: string;
  placeholder: string;
  label: string;
  name: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

function CustomInput({
  type,
  placeholder,
  label,
  onChange,
  name,
  value,
}: Props) {
  return (
    <div className="flex flex-col">
      <label htmlFor="username">{label}</label>
      <input
        name={name}
        type={type}
        value={value}
        className="border border-gray-300 rounded-lg p-1 focus:outline-none bg-gray-200"
        placeholder={placeholder}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e)}
      />
    </div>
  );
}

export default CustomInput;
