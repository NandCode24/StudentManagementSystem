import FadeIn from "@/components/common/FadeIn";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-50 via-white to-purple-100" />

      <div className="absolute left-10 top-20 h-72 w-72 rounded-full bg-purple-400/20 blur-3xl" />

      <div className="absolute right-10 bottom-10 h-72 w-72 rounded-full bg-fuchsia-400/20 blur-3xl" />

      <div className="relative container mx-auto px-6 text-center">
        <div className="mx-auto max-w-4xl">
          <FadeIn>
            <h1 className="text-5xl font-bold tracking-tight md:text-7xl">
              Empowering Students Through
              <span className="block text-primary">Data-Driven Learning</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              Track attendance, monitor academic performance, manage portfolios,
              and help students achieve better outcomes with intelligent
              insights.
            </p>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div className="mt-8 flex justify-center gap-4">
              <Button size="lg">Explore Features</Button>

              <Button variant="outline" size="lg">
                Learn More
              </Button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
