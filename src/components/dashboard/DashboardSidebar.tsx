"use client";

import Link from "next/link";
import {
  GraduationCap,
  LayoutDashboard,
  CalendarDays,
  BarChart3,
  Trophy,
  Settings,
} from "lucide-react";

interface DashboardSidebarProps {
  role: "teacher" | "student" | "parent";
}

export default function DashboardSidebar({ role }: DashboardSidebarProps) {
  return (
    <aside className="hidden w-72 border-r bg-white lg:block">
      <div className="flex h-20 items-center gap-3 border-b px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
          <GraduationCap className="h-5 w-5" />
        </div>

        <div>
          <h2 className="font-bold">PV Vidhyapeeth</h2>

          <p className="text-xs text-muted-foreground capitalize">
            {role} Portal
          </p>
        </div>
      </div>

      <nav className="space-y-2 p-4">
        <Link
          href="#"
          className="flex items-center gap-3 rounded-xl bg-primary/10 px-4 py-3 text-primary"
        >
          <LayoutDashboard className="h-5 w-5" />
          Dashboard
        </Link>

        <Link
          href="#"
          className="flex items-center gap-3 rounded-xl px-4 py-3 transition hover:bg-purple-50"
        >
          <CalendarDays className="h-5 w-5" />
          Attendance
        </Link>

        <Link
          href="#"
          className="flex items-center gap-3 rounded-xl px-4 py-3 transition hover:bg-purple-50"
        >
          <BarChart3 className="h-5 w-5" />
          Analytics
        </Link>

        <Link
          href="#"
          className="flex items-center gap-3 rounded-xl px-4 py-3 transition hover:bg-purple-50"
        >
          <Trophy className="h-5 w-5" />
          Portfolio
        </Link>

        <Link
          href="#"
          className="flex items-center gap-3 rounded-xl px-4 py-3 transition hover:bg-purple-50"
        >
          <Settings className="h-5 w-5" />
          Settings
        </Link>
      </nav>
    </aside>
  );
}
