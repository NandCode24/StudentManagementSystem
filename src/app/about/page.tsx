import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden py-32">
          <div className="absolute inset-0 bg-gradient-to-b from-purple-50 via-white to-purple-100" />

          <div className="container relative mx-auto px-6 text-center">
            <span className="rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              About Us
            </span>

            <h1 className="mt-8 text-5xl font-bold md:text-7xl">
              Building The Future Of
              <span className="block text-primary">Student Success</span>
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">
              PV Vidhyapeeth helps institutions track attendance, monitor
              performance, manage portfolios, and create data-driven learning
              experiences.
            </p>
          </div>
        </section>

        {/* Mission + Vision */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="grid gap-8 lg:grid-cols-2">
              <div className="rounded-3xl border bg-white p-8 shadow-sm">
                <h2 className="text-3xl font-bold">Our Mission</h2>

                <p className="mt-4 text-muted-foreground">
                  To empower students, teachers, and parents through technology
                  that makes learning measurable, transparent, and impactful.
                </p>
              </div>

              <div className="rounded-3xl border bg-white p-8 shadow-sm">
                <h2 className="text-3xl font-bold">Our Vision</h2>

                <p className="mt-4 text-muted-foreground">
                  To become the most trusted student analytics and performance
                  management platform for educational institutions.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-24 bg-purple-50/50">
          <div className="container mx-auto px-6">
            <div className="grid gap-6 md:grid-cols-4">
              <div className="rounded-3xl bg-white p-8 text-center shadow-sm">
                <h3 className="text-5xl font-bold text-primary">1000+</h3>

                <p className="mt-2 text-muted-foreground">Students</p>
              </div>

              <div className="rounded-3xl bg-white p-8 text-center shadow-sm">
                <h3 className="text-5xl font-bold text-primary">50+</h3>

                <p className="mt-2 text-muted-foreground">Teachers</p>
              </div>

              <div className="rounded-3xl bg-white p-8 text-center shadow-sm">
                <h3 className="text-5xl font-bold text-primary">95%</h3>

                <p className="mt-2 text-muted-foreground">Success Rate</p>
              </div>

              <div className="rounded-3xl bg-white p-8 text-center shadow-sm">
                <h3 className="text-5xl font-bold text-primary">20+</h3>

                <p className="mt-2 text-muted-foreground">Batches</p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="text-center">
              <h2 className="text-4xl font-bold">Why Choose PV Vidhyapeeth?</h2>

              <p className="mt-4 text-muted-foreground">
                A complete ecosystem for students, parents, and teachers.
              </p>
            </div>

            <div className="mt-16 grid gap-6 md:grid-cols-3">
              <div className="rounded-3xl border p-8">
                <h3 className="text-2xl font-bold">Attendance Tracking</h3>

                <p className="mt-4 text-muted-foreground">
                  Real-time attendance monitoring and analytics.
                </p>
              </div>

              <div className="rounded-3xl border p-8">
                <h3 className="text-2xl font-bold">Performance Analytics</h3>

                <p className="mt-4 text-muted-foreground">
                  Detailed academic insights and reports.
                </p>
              </div>

              <div className="rounded-3xl border p-8">
                <h3 className="text-2xl font-bold">Student Portfolio</h3>

                <p className="mt-4 text-muted-foreground">
                  Showcase achievements, activities, and skills.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
