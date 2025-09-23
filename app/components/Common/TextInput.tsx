import React from "react";

interface PageProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  className?: string;
  inputClass?: string;
}

const TextInput = ({ className, inputClass, label, ...props }: PageProps) => {
  return (
    <div className={className}>
      {label && (
        <label className={"block p-1"}>
          {label} {props.required && <span className="font-bold text-red-500">*</span>}
        </label>
      )}
      <input
        className={`border text-sm rounded-lg block w-full px-4 py-3 bg-gray-900 border-gray-600 placeholder-gray-400 text-white focus:ring-sky-500 focus:border-sky-500 focus:outline-none ${inputClass}`}
        {...props}
      />
    </div>
  );
};

export default TextInput;
