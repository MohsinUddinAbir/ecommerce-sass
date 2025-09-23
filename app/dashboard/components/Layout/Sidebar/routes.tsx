import React from "react";
import { FiBarChart, FiMessageSquare, FiSettings, FiUsers } from "react-icons/fi";
import { PiCardholder, PiCards, PiGameController } from "react-icons/pi";

export type Route = {
  path: string;
  icon: React.ReactNode;
  name: string;
  roles: string[];
  routes?: Array<{
    name: string;
    path: string;
  }>;
};

const routes: Array<Route> = [
  {
    path: "/dashboard",
    icon: <FiBarChart />,
    name: "Dashboard",
    roles: ["ADMIN", "SUPERADMIN"],
  },
  {
    path: "/dashboard/users",
    icon: <FiUsers />,
    name: "Users",
    roles: ["ADMIN", "SUPERADMIN"],
  },
  {
    path: "/dashboard/events",
    icon: <PiCards />,
    name: "Events",
    roles: ["ADMIN", "SUPERADMIN"],
  },
  // {
  //   path: "/dashboard/experiments",
  //   icon: <PiGameController />,
  //   name: "Experiments",
  //   roles: ["ADMIN", "SUPERADMIN"],
  // },
  // {
  //   path: "/dashboard/transactions",
  //   icon: <PiCardholder />,
  //   name: "Transactions",
  //   roles: ["ADMIN", "SUPERADMIN"],
  // },
  // {
  //   path: "/dashboard/support",
  //   icon: <FiMessageSquare />,
  //   name: "Support",
  //   roles: ["ADMIN", "SUPERADMIN"],
  // },
  {
    path: "/dashboard/settings",
    icon: <FiSettings />,
    name: "Settings",
    roles: ["SUPERADMIN"],
  },
  // {
  //   path: "/dashboard/settings",
  //   icon: "OutlineCogIcon",
  //   name: "Settings",
  //   roles: ["ADMIN"],
  //   routes: [
  //     {
  //       path: "/dashboard/settings",
  //       name: "Site Settings",
  //     },
  //   ],
  // },
];

export default routes;
