import React, { useState } from "react";
import UserDropdown from "../UserDropdown";
import { FiMenu } from "react-icons/fi";
import { BellIcon } from "../../../../components/Icons";
import { useSession } from "@/app/components/Contexts/AppSessionProvider";
import { useSidebarContext } from "../../Contexts/SidebarContext";

function Header() {
  const { session } = useSession();
  const { toggleSidebar } = useSidebarContext();

  const [isNotificationsMenuOpen, setIsNotificationsMenuOpen] = useState(false);

  function handleNotificationsClick() {
    setIsNotificationsMenuOpen(!isNotificationsMenuOpen);
  }

  return (
    <header className="z-40 py-4 bg-white shadow-bottom dark:bg-gray-800">
      <div className="flex items-center justify-between h-full px-6 mx-auto text-purple-600 dark:text-purple-300">
        <button
          className="w-10 h-10 flex items-center justify-center mr-4 rounded-md lg:hidden focus:outline-none focus:shadow-outline-purple"
          onClick={toggleSidebar}
          aria-label="Menu"
        >
          <FiMenu className="w-6 h-6" aria-hidden="true" />
        </button>
        <div className="flex justify-center flex-1 lg:mr-32">
          {/* <div className="relative w-full max-w-xl mr-6 focus-within:text-purple-500">
            <div className="absolute inset-y-0 flex items-center pl-2">
              <SearchIcon className="w-4 h-4" aria-hidden="true" />
            </div>
            <Input
              className="pl-8 text-gray-700"
              placeholder="Search for projects"
              aria-label="Search"
              onPointerEnterCapture={undefined}
              onPointerLeaveCapture={undefined}
              css={undefined}
              crossOrigin={undefined}
            />
          </div> */}
        </div>
        <ul className="flex items-center flex-shrink-0 space-x-4">
          {/* <li className="flex">
            <button
              className="w-10 h-10 flex items-center justify-center rounded-md focus:outline-none focus:shadow-outline-purple"
              onClick={toggleTheme}
              aria-label="Toggle color mode"
            >
              {theme === "dark" ? <MoonIcon className="w-6 h-6" aria-hidden="true" /> : <SunIcon className="w-6 h-6" aria-hidden="true" />}
            </button>
          </li> */}
          <li className="relative">
            <button
              className="w-10 h-10 flex items-center justify-center relative align-middle rounded-md focus:outline-none focus:shadow-outline-purple"
              onClick={handleNotificationsClick}
              aria-label="Notifications"
              aria-haspopup="true"
            >
              <BellIcon className="w-6 h-6" aria-hidden="true" />
              <span aria-hidden="true" className="absolute top-1 right-1 inline-block w-2 h-2 bg-red-600 border-2 border-white rounded-full dark:border-gray-800"></span>
            </button>
          </li>
          <li className="relative">{session && <UserDropdown />}</li>
        </ul>
      </div>
    </header>
  );
}

export default Header;
