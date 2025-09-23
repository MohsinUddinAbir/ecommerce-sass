import React from "react";
import DesktopSidebar from "./DesktopSidebar";
import MobileSidebar from "./MobileSidebar";

type Props = {
  className?: string;
};

const Sidebar = ({ className }: Props) => {
  return (
    <>
      <DesktopSidebar className={className} />
      <MobileSidebar className={className} />
    </>
  );
};

export default Sidebar;
