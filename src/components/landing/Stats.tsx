import FadeIn from "@/components/common/FadeIn";

const stats = [
  {
    title: "1000+",
    subtitle: "Students",
  },
  {
    title: "50+",
    subtitle: "Teachers",
  },
  {
    title: "95%",
    subtitle: "Success Rate",
  },
  {
    title: "20+",
    subtitle: "Batches",
  },
];

export default function Stats() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="grid gap-6 md:grid-cols-4">
          {stats.map((item, index) => (
            <FadeIn key={item.title} delay={index * 0.1}>
              <div className="rounded-2xl border bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                <h3 className="text-4xl font-bold">{item.title}</h3>

                <p className="mt-2 text-muted-foreground">{item.subtitle}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
