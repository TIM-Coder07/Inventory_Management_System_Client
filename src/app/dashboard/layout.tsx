import type { ReactNode } from "react";

import AppSidebar from "@/components/Sidebar/AppSidebar";

import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar";
import DashboardContent from "./DashboardContent";

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <SidebarProvider defaultOpen>
      <AppSidebar />

      <SidebarInset className="min-w-0">
        <DashboardContent>
          {children}
        </DashboardContent>
      </SidebarInset>
    </SidebarProvider>
  );
}