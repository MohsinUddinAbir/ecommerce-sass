import React from "react";
import classNames from "classnames";
import SidebarContent from "./SidebarContent";
import { useSidebarContext } from "../../Contexts/SidebarContext";
import { FiX } from "react-icons/fi";

type Props = {
  className?: string;
};

function MobileSidebar({ className }: Props) {
  const { isSidebarOpen, closeSidebar } = useSidebarContext();

  return (
    <aside
      className={classNames(
        `fixed inset-y-0 z-50 flex-shrink-0 w-64 shadow-xl overflow-y-auto bg-white transition-transform duration-75 dark:bg-gray-800 lg:hidden ${!isSidebarOpen && "hidden"}`,
        className
      )}
    >
      <button onClick={() => closeSidebar()} className="absolute top-4 right-4 w-7 h-7 flex items-center justify-center text-purple-600 dark:text-purple-300">
        <FiX size={24} />
      </button>

      <SidebarContent />
    </aside>
  );
}

export default MobileSidebar;
