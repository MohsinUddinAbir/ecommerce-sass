import React from "react";
import classNames from "classnames";
import SidebarContent from "./SidebarContent";

type Props = {
  className?: string;
};

function DesktopSidebar({ className }: Props) {
  return (
    <aside className={classNames("z-30 flex-shrink-0 hidden w-64 overflow-y-auto bg-white dark:bg-gray-800 lg:block", className)}>
      <SidebarContent />
    </aside>
  );
}

export default DesktopSidebar;
