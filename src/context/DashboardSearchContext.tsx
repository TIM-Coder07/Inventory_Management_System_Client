
"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

interface DashboardSearchContextType {
  search: string;
  setSearch: (value: string) => void;
}

const DashboardSearchContext =
  createContext<DashboardSearchContextType | undefined>(
    undefined
  );

export function DashboardSearchProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [search, setSearch] = useState("");

  return (
    <DashboardSearchContext.Provider
      value={{ search, setSearch }}
    >
      {children}
    </DashboardSearchContext.Provider>
  );
}

export function useDashboardSearch() {
  const context = useContext(DashboardSearchContext);

  if (!context) {
    throw new Error(
      "useDashboardSearch must be used inside DashboardSearchProvider"
    );
  }

  return context;
}
