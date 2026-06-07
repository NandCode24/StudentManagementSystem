import { CalendarDays, TrendingUp, Trophy, Users } from "lucide-react";

export default function DashboardPreview() {
  return (
    <section className="relative overflow-hidden py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-50 via-white to-purple-100" />

      <div className="absolute left-20 top-20 h-72 w-72 rounded-full bg-purple-500/20 blur-3xl" />
      <div className="absolute right-20 bottom-20 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl" />

      <div className="container relative mx-auto px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            Dashboard Experience
          </span>

          <h2 className="mt-6 text-4xl font-bold md:text-6xl">
            Everything You Need
            <span className="block text-primary">In One Dashboard</span>
          </h2>

          <p className="mt-6 text-lg text-muted-foreground">
            Teachers, students, and parents get dedicated dashboards with
            attendance tracking, performance analytics, and portfolio
            management.
          </p>
        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-3">
          {/* Teacher Dashboard */}
          <div className="rounded-3xl border border-purple-200 bg-white/80 p-6 shadow-xl backdrop-blur">
            <div className="mb-6 flex items-center gap-3">
              <Users className="h-8 w-8 text-primary" />
              <h3 className="text-2xl font-bold">Teacher Dashboard</h3>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl bg-purple-50 p-4">
                <p className="text-sm text-muted-foreground">Total Students</p>
                <h4 className="text-3xl font-bold">1,250</h4>
              </div>

              <div className="rounded-2xl bg-purple-50 p-4">
                <p className="text-sm text-muted-foreground">
                  Attendance Today
                </p>
                <h4 className="text-3xl font-bold">94%</h4>
              </div>

              <div className="rounded-2xl bg-purple-50 p-4">
                <p className="text-sm text-muted-foreground">Upcoming Tests</p>
                <h4 className="text-3xl font-bold">12</h4>
              </div>
            </div>
          </div>

          {/* Student Dashboard */}
          <div className="scale-105 rounded-3xl border-2 border-primary bg-white p-6 shadow-2xl">
            <div className="mb-6 flex items-center gap-3">
              <TrendingUp className="h-8 w-8 text-primary" />
              <h3 className="text-2xl font-bold">Student Dashboard</h3>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl bg-purple-50 p-4">
                <p className="text-sm text-muted-foreground">Average Score</p>
                <h4 className="text-3xl font-bold">87%</h4>
              </div>

              <div className="rounded-2xl bg-purple-50 p-4">
                <p className="text-sm text-muted-foreground">Attendance</p>
                <h4 className="text-3xl font-bold">92%</h4>
              </div>

              <div className="rounded-2xl bg-purple-50 p-4">
                <p className="text-sm text-muted-foreground">Class Rank</p>
                <h4 className="text-3xl font-bold">#5</h4>
              </div>
            </div>
          </div>

          {/* Parent Dashboard */}
          <div className="rounded-3xl border border-purple-200 bg-white/80 p-6 shadow-xl backdrop-blur">
            <div className="mb-6 flex items-center gap-3">
              <CalendarDays className="h-8 w-8 text-primary" />
              <h3 className="text-2xl font-bold">Parent Dashboard</h3>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl bg-purple-50 p-4">
                <p className="text-sm text-muted-foreground">Attendance</p>
                <h4 className="text-3xl font-bold">91%</h4>
              </div>

              <div className="rounded-2xl bg-purple-50 p-4">
                <p className="text-sm text-muted-foreground">Latest Result</p>
                <h4 className="text-3xl font-bold">89%</h4>
              </div>

              <div className="rounded-2xl bg-purple-50 p-4">
                <p className="text-sm text-muted-foreground">Achievements</p>
                <h4 className="text-3xl font-bold">14</h4>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Achievement Banner */}
        <div className="mt-16 rounded-3xl bg-primary p-8 text-white shadow-2xl">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-4">
              <Trophy className="h-10 w-10" />
              <div>
                <h3 className="text-2xl font-bold">Student Success Tracking</h3>

                <p className="text-white/80">
                  Attendance, academics, and achievements — all in one place.
                </p>
              </div>
            </div>

            <div className="text-center md:text-right">
              <h4 className="text-4xl font-bold">95%</h4>
              <p className="text-white/80">Success Rate</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
