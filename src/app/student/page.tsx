import DashboardShell from "@/components/dashboard/DashboardShell";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatsCard from "@/components/dashboard/StatsCard";

import {
  Trophy,
  CalendarDays,
  TrendingUp,
  Award,
  BarChart3,
  BookOpen,
  Target,
  Star,
} from "lucide-react";

export default function StudentDashboardPage() {
  return (
    <DashboardShell role="student">
      <DashboardHeader
        title="Student Dashboard"
        subtitle="Track your attendance, performance, and achievements."
      />

      <div className="space-y-8 p-6">
        {/* Stats */}
        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <StatsCard
            title="Attendance"
            value="92%"
            description="Current Semester"
            icon={<CalendarDays className="h-6 w-6" />}
          />

          <StatsCard
            title="Average Score"
            value="87%"
            description="Across all tests"
            icon={<TrendingUp className="h-6 w-6" />}
          />

          <StatsCard
            title="Class Rank"
            value="#5"
            description="Out of 120 students"
            icon={<Trophy className="h-6 w-6" />}
          />

          <StatsCard
            title="Achievements"
            value="14"
            description="Verified achievements"
            icon={<Award className="h-6 w-6" />}
          />
        </section>

        {/* Performance + Attendance */}
        <section className="grid gap-6 lg:grid-cols-3">
          {/* Performance Chart */}
          <div className="rounded-3xl border bg-white p-6 shadow-sm lg:col-span-2">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold">Performance Trend</h2>

              <span className="text-sm text-muted-foreground">
                Last 6 Tests
              </span>
            </div>

            <div className="flex h-[300px] items-center justify-center rounded-2xl bg-gradient-to-br from-purple-100 via-violet-50 to-fuchsia-100">
              <div className="text-center">
                <BarChart3 className="mx-auto h-12 w-12 text-primary" />

                <h3 className="mt-4 font-semibold">Performance Analytics</h3>

                <p className="text-sm text-muted-foreground">
                  Recharts integration later
                </p>
              </div>
            </div>
          </div>

          {/* Attendance Ring Placeholder */}
          <div className="rounded-3xl border bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-xl font-bold">Attendance Status</h2>

            <div className="flex flex-col items-center">
              <div className="flex h-48 w-48 items-center justify-center rounded-full border-[16px] border-primary bg-primary/5">
                <div className="text-center">
                  <h3 className="text-5xl font-bold text-primary">92%</h3>

                  <p className="text-muted-foreground">Present</p>
                </div>
              </div>

              <p className="mt-6 text-center text-sm text-muted-foreground">
                Above the minimum required attendance of 75%
              </p>
            </div>
          </div>
        </section>

        {/* Upcoming Exams + Achievements */}
        <section className="grid gap-6 lg:grid-cols-2">
          {/* Upcoming Exams */}
          <div className="rounded-3xl border bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-3">
              <BookOpen className="h-6 w-6 text-primary" />

              <h2 className="text-xl font-bold">Upcoming Exams</h2>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border p-4">
                <h3 className="font-semibold">Mathematics</h3>

                <p className="text-sm text-muted-foreground">15 August 2026</p>
              </div>

              <div className="rounded-2xl border p-4">
                <h3 className="font-semibold">Science</h3>

                <p className="text-sm text-muted-foreground">20 August 2026</p>
              </div>

              <div className="rounded-2xl border p-4">
                <h3 className="font-semibold">English</h3>

                <p className="text-sm text-muted-foreground">25 August 2026</p>
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div className="rounded-3xl border bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-3">
              <Star className="h-6 w-6 text-primary" />

              <h2 className="text-xl font-bold">Recent Achievements</h2>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border p-4">
                <div className="flex items-center gap-3">
                  <Trophy className="h-5 w-5 text-yellow-500" />

                  <div>
                    <h3 className="font-semibold">Hackathon Winner</h3>

                    <p className="text-sm text-muted-foreground">
                      Inter School Coding Competition
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border p-4">
                <div className="flex items-center gap-3">
                  <Award className="h-5 w-5 text-primary" />

                  <div>
                    <h3 className="font-semibold">Academic Excellence</h3>

                    <p className="text-sm text-muted-foreground">
                      Top 10 in Class
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border p-4">
                <div className="flex items-center gap-3">
                  <Target className="h-5 w-5 text-green-500" />

                  <div>
                    <h3 className="font-semibold">Sports Participation</h3>

                    <p className="text-sm text-muted-foreground">
                      Annual Sports Meet
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Recent Test Results */}
        <section className="rounded-3xl border bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-bold">Recent Test Results</h2>

            <button className="text-sm text-primary hover:underline">
              View All
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="pb-4 text-left">Subject</th>
                  <th className="pb-4 text-left">Marks</th>
                  <th className="pb-4 text-left">Percentage</th>
                  <th className="pb-4 text-left">Status</th>
                </tr>
              </thead>

              <tbody>
                <tr className="border-b">
                  <td className="py-4">Mathematics</td>
                  <td className="py-4">45 / 50</td>
                  <td className="py-4">90%</td>
                  <td className="py-4">
                    <span className="rounded-full bg-green-100 px-3 py-1 text-sm text-green-700">
                      Excellent
                    </span>
                  </td>
                </tr>

                <tr className="border-b">
                  <td className="py-4">Science</td>
                  <td className="py-4">42 / 50</td>
                  <td className="py-4">84%</td>
                  <td className="py-4">
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700">
                      Good
                    </span>
                  </td>
                </tr>

                <tr>
                  <td className="py-4">English</td>
                  <td className="py-4">47 / 50</td>
                  <td className="py-4">94%</td>
                  <td className="py-4">
                    <span className="rounded-full bg-purple-100 px-3 py-1 text-sm text-purple-700">
                      Outstanding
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
