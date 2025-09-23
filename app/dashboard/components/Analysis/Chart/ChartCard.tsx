import React from "react";

type Props = {
  children: React.ReactNode;
  title: string;
};

function ChartCard({ children, title }: Props) {
  return (
    <div className="w-full p-4 bg-white rounded-lg shadow-xs dark:bg-gray-900 shadow-lg">
      <p className="mb-4 font-semibold text-gray-800 dark:text-gray-300">{title}</p>
      {children}
    </div>
  );
}

export default ChartCard;
