"use client";

import React, { useEffect } from "react";
import Header from "./components/Layout/Header";
import Sidebar from "./components/Layout/Sidebar";
import { useRouter } from "next/navigation";
import { useSession } from "../components/Contexts/AppSessionProvider";
import { SidebarProvider, useSidebarContext } from "./components/Contexts/SidebarContext";

type PageProps = {
  children: React.ReactNode;
};

function DashboardLayout({ children }: PageProps) {
  const { session, loading } = useSession();
  const { push: navigate } = useRouter();
  const { isSidebarOpen } = useSidebarContext();

  useEffect(() => {
    if (!session && !loading) {
      navigate("/");
    }
  }, [session, loading]);

  return (
    <SidebarProvider>
      {session && (
        <div className={`flex h-screen bg-gray-50 dark:bg-gray-900 ${isSidebarOpen && "overflow-hidden"}`}>
          <Sidebar className="left-side" />
          <div className={"flex flex-col flex-1 w-full right-side"}>
            <Header />
            <main className="w-full min-h-[80vh] overflow-x-hidden overflow-y-auto">
              <div className="p-4 lg:p-6 w-full overflow-x-hidden">{children}</div>
            </main>
          </div>
        </div>
      )}
    </SidebarProvider>
  );
}

export default DashboardLayout;
