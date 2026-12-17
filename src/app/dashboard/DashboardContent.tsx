
"use client";

import { ReactNode } from "react";

import DashboardNavbar from "@/components/Navbar/DashboardNavbar";
import {
  DashboardSearchProvider,
} from "@/context/DashboardSearchContext";

export default function DashboardContent({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <DashboardSearchProvider>
      <DashboardNavbar />

      <main className="min-h-screen flex-1 p-6">
        {children}
      </main>
    </DashboardSearchProvider>
  );
}
