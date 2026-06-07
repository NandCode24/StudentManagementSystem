import FadeIn from "@/components/common/FadeIn";
import { BarChart3, CalendarDays, Trophy, Users } from "lucide-react";

const features = [
  {
    title: "Attendance Tracking",
    description:
      "Monitor student attendance with detailed records and analytics.",
    icon: CalendarDays,
  },
  {
    title: "Performance Analytics",
    description: "Track academic growth through insightful charts and reports.",
    icon: BarChart3,
  },
  {
    title: "Student Portfolio",
    description:
      "Maintain achievements, extracurricular activities, and skills.",
    icon: Trophy,
  },
  {
    title: "Parent Monitoring",
    description: "Allow parents to stay informed about student progress.",
    icon: Users,
  },
];

export default function Features() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <FadeIn>
          <div className="text-center">
            <h2 className="text-4xl font-bold">Powerful Features</h2>

            <p className="mt-4 text-muted-foreground">
              Everything needed to manage and monitor student performance.
            </p>
          </div>
        </FadeIn>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <FadeIn key={feature.title} delay={index * 0.1}>
                <div className="group rounded-3xl border border-purple-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-purple-200">
                  <Icon className="mb-4 h-10 w-10 text-primary transition-transform duration-300 group-hover:scale-110" />

                  <h3 className="text-xl font-semibold">{feature.title}</h3>

                  <p className="mt-3 text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
