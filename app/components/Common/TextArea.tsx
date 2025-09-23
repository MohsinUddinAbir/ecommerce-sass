import React from "react";

interface PageProps extends React.InputHTMLAttributes<HTMLTextAreaElement> {
  className?: string;
  inputClass?: string;
  rows?: number;
  label?: string;
}

const TextArea = ({ className, inputClass, label, rows = 3, ...props }: PageProps) => {
  return (
    <div className={className}>
      {label && (
        <div className="block pl-1">
          {label} {props.required && <span className="font-bold text-red-500">*</span>}
        </div>
      )}
      <textarea
        className={`border text-sm rounded-lg block w-full px-4 py-3 bg-gray-900 border-gray-600 placeholder-gray-400 text-white focus:ring-sky-500 focus:border-sky-500 focus:outline-none ${inputClass}`}
        rows={rows}
        {...props}
      ></textarea>
    </div>
  );
};

export default TextArea;
