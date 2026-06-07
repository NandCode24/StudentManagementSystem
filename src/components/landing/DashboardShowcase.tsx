import FadeIn from "@/components/common/FadeIn";
import { CalendarDays, TrendingUp, Trophy, Users } from "lucide-react";

export default function DashboardShowcase() {
  return (
    <section className="relative overflow-hidden py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-purple-50/30 to-white" />

      <div className="absolute left-20 top-20 h-72 w-72 rounded-full bg-purple-400/10 blur-3xl" />
      <div className="absolute right-20 bottom-20 h-72 w-72 rounded-full bg-fuchsia-400/10 blur-3xl" />

      <div className="container relative mx-auto px-6">
        <FadeIn>
          <div className="mx-auto max-w-3xl text-center">
            <span className="rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              Powerful Dashboards
            </span>

            <h2 className="mt-6 text-5xl font-bold">
              One Platform.
              <span className="block text-primary">Three Experiences.</span>
            </h2>

            <p className="mt-6 text-lg text-muted-foreground">
              Dedicated dashboards for teachers, students, and parents designed
              to simplify academic management.
            </p>
          </div>
        </FadeIn>

        <div className="mt-24 grid gap-10 lg:grid-cols-3">
          {/* Teacher */}
          <FadeIn delay={0.1}>
            <div className="rounded-[32px] border border-purple-100 bg-white p-6 shadow-xl transition-all duration-300 hover:-translate-y-3 hover:shadow-purple-200">
              <div className="mb-6 flex items-center gap-3">
                <Users className="h-7 w-7 text-primary" />
                <h3 className="text-xl font-bold">Teacher Dashboard</h3>
              </div>

              <div className="space-y-4">
                <div className="rounded-2xl bg-purple-50 p-4">
                  <p className="text-sm text-muted-foreground">
                    Total Students
                  </p>

                  <h4 className="text-3xl font-bold">1,250</h4>
                </div>

                <div className="h-32 rounded-2xl bg-gradient-to-r from-purple-100 to-fuchsia-100" />

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-purple-50 p-4">
                    <p className="text-xs">Attendance</p>

                    <h5 className="text-xl font-bold">94%</h5>
                  </div>

                  <div className="rounded-xl bg-purple-50 p-4">
                    <p className="text-xs">Tests</p>

                    <h5 className="text-xl font-bold">12</h5>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Student */}
          <FadeIn delay={0.2}>
            <div className="scale-105 rounded-[32px] border-2 border-primary bg-white p-6 shadow-2xl transition-all duration-300 hover:-translate-y-3">
              <div className="mb-6 flex items-center gap-3">
                <TrendingUp className="h-7 w-7 text-primary" />
                <h3 className="text-xl font-bold">Student Dashboard</h3>
              </div>

              <div className="space-y-4">
                <div className="rounded-2xl bg-primary p-5 text-white">
                  <p className="text-white/80">Average Score</p>

                  <h4 className="text-4xl font-bold">87%</h4>
                </div>

                <div className="h-32 rounded-2xl bg-gradient-to-r from-purple-200 via-violet-200 to-fuchsia-200" />

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-purple-50 p-4">
                    <p className="text-xs">Attendance</p>

                    <h5 className="text-xl font-bold">92%</h5>
                  </div>

                  <div className="rounded-xl bg-purple-50 p-4">
                    <p className="text-xs">Rank</p>

                    <h5 className="text-xl font-bold">#5</h5>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Parent */}
          <FadeIn delay={0.3}>
            <div className="rounded-[32px] border border-purple-100 bg-white p-6 shadow-xl transition-all duration-300 hover:-translate-y-3 hover:shadow-purple-200">
              <div className="mb-6 flex items-center gap-3">
                <CalendarDays className="h-7 w-7 text-primary" />
                <h3 className="text-xl font-bold">Parent Dashboard</h3>
              </div>

              <div className="space-y-4">
                <div className="rounded-2xl bg-purple-50 p-4">
                  <p className="text-sm text-muted-foreground">
                    Child Progress
                  </p>

                  <h4 className="text-3xl font-bold">Excellent</h4>
                </div>

                <div className="h-32 rounded-2xl bg-gradient-to-r from-purple-100 to-violet-100" />

                <div className="rounded-xl bg-purple-50 p-4">
                  <div className="flex items-center gap-3">
                    <Trophy className="h-5 w-5 text-primary" />
                    <span className="font-medium">14 Achievements</span>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-4">
          {[
            ["1000+", "Students"],
            ["50+", "Teachers"],
            ["95%", "Success Rate"],
            ["20+", "Batches"],
          ].map(([value, label], index) => (
            <FadeIn key={label} delay={0.4 + index * 0.1}>
              <div className="rounded-3xl border bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">
                <h3 className="text-4xl font-bold text-primary">{value}</h3>

                <p className="text-muted-foreground">{label}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
