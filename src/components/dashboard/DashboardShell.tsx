import { ReactNode } from "react";
import DashboardSidebar from "./DashboardSidebar";

interface DashboardShellProps {
  children: ReactNode;
  role: "teacher" | "student" | "parent";
}

export default function DashboardShell({
  children,
  role,
}: DashboardShellProps) {
  return (
    <div className="min-h-screen bg-purple-50/40">
      <div className="flex">
        <DashboardSidebar role={role} />

        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
