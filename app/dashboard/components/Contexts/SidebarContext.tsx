import React, { useState, useMemo, createContext, useContext, useCallback } from "react";

type Props = {
  children: React.ReactNode;
};

type ContextTypes = {
  isSidebarOpen: boolean;
  closeSidebar: () => void;
  toggleSidebar: () => void;
};

// create context
export const SidebarContext = createContext<ContextTypes>({} as ContextTypes);

export function useSidebarContext() {
  return useContext(SidebarContext);
}

export const SidebarProvider = ({ children }: Props) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = useCallback(() => {
    setIsSidebarOpen(!isSidebarOpen);
  }, [isSidebarOpen]);

  const closeSidebar = useCallback(() => {
    setIsSidebarOpen(false);
  }, []);

  const value = useMemo(
    () => ({
      isSidebarOpen,
      closeSidebar,
      toggleSidebar,
    }),
    [isSidebarOpen, closeSidebar, toggleSidebar]
  );

  return <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>;
};
