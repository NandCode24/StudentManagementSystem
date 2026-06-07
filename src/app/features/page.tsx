import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import {
  CalendarDays,
  BarChart3,
  Trophy,
  Users,
  ShieldCheck,
  GraduationCap,
} from "lucide-react";

const features = [
  {
    icon: CalendarDays,
    title: "Attendance Tracking",
    description:
      "Track daily attendance with detailed reports, historical records, and attendance analytics.",
  },
  {
    icon: BarChart3,
    title: "Performance Analytics",
    description:
      "Visualize academic progress using charts, test results, rankings, and performance trends.",
  },
  {
    icon: Trophy,
    title: "Student Portfolio",
    description:
      "Maintain achievements, extracurricular activities, certifications, and student accomplishments.",
  },
  {
    icon: Users,
    title: "Parent Monitoring",
    description:
      "Keep parents informed with attendance records, academic progress, and achievement updates.",
  },
  {
    icon: ShieldCheck,
    title: "Role-Based Access",
    description:
      "Secure dashboards for teachers, students, and parents with controlled permissions.",
  },
  {
    icon: GraduationCap,
    title: "Academic Insights",
    description:
      "Generate meaningful academic reports that help improve learning outcomes.",
  },
];

export default function FeaturesPage() {
  return (
    <>
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden py-32">
          <div className="absolute inset-0 bg-gradient-to-b from-purple-50 via-white to-purple-100" />

          <div className="container relative mx-auto px-6 text-center">
            <span className="rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              Platform Features
            </span>

            <h1 className="mt-8 text-5xl font-bold md:text-7xl">
              Everything Needed To
              <span className="block text-primary">Manage Student Success</span>
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">
              Built for educational institutions that want to improve
              attendance, monitor performance, and empower students through
              data-driven insights.
            </p>
          </div>
        </section>

        {/* Feature Grid */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className="group rounded-3xl border border-purple-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-purple-100"
                  >
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-primary">
                      <Icon className="h-7 w-7" />
                    </div>

                    <h3 className="text-2xl font-bold">{feature.title}</h3>

                    <p className="mt-4 text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Highlight Section */}
        <section className="py-24 bg-purple-50/50">
          <div className="container mx-auto px-6">
            <div className="grid items-center gap-16 lg:grid-cols-2">
              <div>
                <span className="rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                  Why It Matters
                </span>

                <h2 className="mt-6 text-4xl font-bold md:text-5xl">
                  Data-Driven Learning For Better Outcomes
                </h2>

                <p className="mt-6 text-lg text-muted-foreground">
                  Institutions can make informed decisions using attendance
                  trends, performance analytics, and portfolio insights.
                </p>

                <ul className="mt-8 space-y-4">
                  <li>✓ Improved attendance tracking</li>
                  <li>✓ Better student engagement</li>
                  <li>✓ Transparent parent communication</li>
                  <li>✓ Stronger academic performance</li>
                </ul>
              </div>

              <div className="rounded-[32px] bg-gradient-to-br from-purple-600 via-violet-600 to-fuchsia-600 p-10 text-white shadow-2xl">
                <h3 className="text-3xl font-bold">95% Student Success Rate</h3>

                <p className="mt-4 text-white/80">
                  Schools using data-driven monitoring can identify performance
                  gaps early and improve outcomes.
                </p>

                <div className="mt-10 grid grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-4xl font-bold">1000+</h4>
                    <p className="text-white/70">Students</p>
                  </div>

                  <div>
                    <h4 className="text-4xl font-bold">50+</h4>
                    <p className="text-white/70">Teachers</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="rounded-[40px] bg-gradient-to-r from-purple-600 via-violet-600 to-fuchsia-600 p-12 text-center text-white shadow-2xl">
              <h2 className="text-4xl font-bold md:text-6xl">
                Ready To Get Started?
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-lg text-white/80">
                Empower students, teachers, and parents with one unified
                platform.
              </p>

              <button className="mt-10 rounded-2xl bg-white px-8 py-4 font-semibold text-purple-700 transition hover:scale-105">
                Explore The Platform
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
