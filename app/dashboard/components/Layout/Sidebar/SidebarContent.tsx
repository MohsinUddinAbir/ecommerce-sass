import React from "react";
import Link from "next/link";
import routes from "./routes";
import { usePathname } from "next/navigation";
import SidebarSubmenu from "./SidebarSubmenu";

function SidebarContent() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    return pathname == path;
  };

  return (
    <div className="py-4 text-gray-500 dark:text-gray-400">
      <div className="flex justify-between">
        <Link className="ml-6 text-xl font-bold text-gray-800 dark:text-gray-200" href="/dashboard">
          Solana Science Labs
        </Link>
      </div>

      <ul className="mt-6">
        {routes.map((route, index) => {
          if (route.routes) {
            return <SidebarSubmenu route={route} key={route.name} />;
          } else {
            return (
              <li className="relative px-6 py-3" key={route.name}>
                <Link
                  href={route.path}
                  className={
                    isActive(route.path)
                      ? "inline-flex items-center w-full text-sm font-semibold transition-colors duration-150 hover:text-gray-800 dark:hover:text-gray-200 text-gray-800 dark:text-gray-100"
                      : "inline-flex items-center w-full text-sm font-semibold transition-colors duration-150 hover:text-gray-800 dark:hover:text-gray-200"
                  }
                >
                  {/* <Icon className="w-5 h-5" aria-hidden="true" icon={route.icon} /> */}
                  {route.icon}
                  <span className="ml-4">{route.name}</span>
                </Link>
              </li>
            );
          }
        })}
      </ul>
    </div>
  );
}

export default SidebarContent;
