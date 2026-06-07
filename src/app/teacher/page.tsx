import DashboardShell from "@/components/dashboard/DashboardShell";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatsCard from "@/components/dashboard/StatsCard";

import {
  Users,
  CalendarDays,
  ClipboardCheck,
  TrendingUp,
  Plus,
  FileText,
  UserCheck,
  BarChart3,
} from "lucide-react";

export default function TeacherDashboardPage() {
  return (
    <DashboardShell role="teacher">
      <DashboardHeader
        title="Teacher Dashboard"
        subtitle="Manage students, attendance, tests, and performance analytics."
      />

      <div className="space-y-8 p-6">
        {/* Stats */}
        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <StatsCard
            title="Total Students"
            value="1,250"
            description="Across all batches"
            icon={<Users className="h-6 w-6" />}
          />

          <StatsCard
            title="Attendance Rate"
            value="94%"
            description="Current month"
            icon={<CalendarDays className="h-6 w-6" />}
          />

          <StatsCard
            title="Tests Conducted"
            value="32"
            description="This semester"
            icon={<ClipboardCheck className="h-6 w-6" />}
          />

          <StatsCard
            title="Average Score"
            value="86%"
            description="Overall performance"
            icon={<TrendingUp className="h-6 w-6" />}
          />
        </section>

        {/* Analytics Row */}
        <section className="grid gap-6 lg:grid-cols-3">
          {/* Attendance Analytics */}
          <div className="rounded-3xl border bg-white p-6 shadow-sm lg:col-span-2">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold">Attendance Analytics</h2>

              <span className="text-sm text-muted-foreground">
                Last 30 Days
              </span>
            </div>

            {/* Placeholder Chart */}
            <div className="flex h-[300px] items-center justify-center rounded-2xl bg-gradient-to-br from-purple-100 via-violet-50 to-fuchsia-100">
              <div className="text-center">
                <BarChart3 className="mx-auto h-12 w-12 text-primary" />

                <h3 className="mt-4 font-semibold">Attendance Chart</h3>

                <p className="text-sm text-muted-foreground">
                  Recharts will be connected later
                </p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="rounded-3xl border bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-xl font-bold">Quick Actions</h2>

            <div className="space-y-4">
              <button className="flex w-full items-center gap-3 rounded-2xl border p-4 text-left transition hover:bg-purple-50">
                <Plus className="h-5 w-5 text-primary" />

                <div>
                  <h3 className="font-medium">Mark Attendance</h3>

                  <p className="text-sm text-muted-foreground">
                    Record daily attendance
                  </p>
                </div>
              </button>

              <button className="flex w-full items-center gap-3 rounded-2xl border p-4 text-left transition hover:bg-purple-50">
                <FileText className="h-5 w-5 text-primary" />

                <div>
                  <h3 className="font-medium">Create Test</h3>

                  <p className="text-sm text-muted-foreground">
                    Add new examination
                  </p>
                </div>
              </button>

              <button className="flex w-full items-center gap-3 rounded-2xl border p-4 text-left transition hover:bg-purple-50">
                <UserCheck className="h-5 w-5 text-primary" />

                <div>
                  <h3 className="font-medium">Manage Students</h3>

                  <p className="text-sm text-muted-foreground">
                    View class records
                  </p>
                </div>
              </button>
            </div>
          </div>
        </section>

        {/* Recent Activity */}
        <section className="rounded-3xl border bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-bold">Recent Activity</h2>

            <button className="text-sm text-primary hover:underline">
              View All
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="pb-4 text-left font-medium">Student</th>

                  <th className="pb-4 text-left font-medium">Activity</th>

                  <th className="pb-4 text-left font-medium">Date</th>

                  <th className="pb-4 text-left font-medium">Status</th>
                </tr>
              </thead>

              <tbody>
                <tr className="border-b">
                  <td className="py-4">Rahul Patel</td>

                  <td className="py-4">Attendance Marked</td>

                  <td className="py-4">Today</td>

                  <td className="py-4">
                    <span className="rounded-full bg-green-100 px-3 py-1 text-sm text-green-700">
                      Present
                    </span>
                  </td>
                </tr>

                <tr className="border-b">
                  <td className="py-4">Priya Shah</td>

                  <td className="py-4">Unit Test Submitted</td>

                  <td className="py-4">Yesterday</td>

                  <td className="py-4">
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700">
                      Completed
                    </span>
                  </td>
                </tr>

                <tr>
                  <td className="py-4">Amit Joshi</td>

                  <td className="py-4">Portfolio Updated</td>

                  <td className="py-4">2 Days Ago</td>

                  <td className="py-4">
                    <span className="rounded-full bg-purple-100 px-3 py-1 text-sm text-purple-700">
                      Updated
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}
