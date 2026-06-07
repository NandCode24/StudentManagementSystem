import FadeIn from "@/components/common/FadeIn";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Patel",
    role: "Student",
    review:
      "The platform helped me track my attendance and improve my academic performance significantly.",
  },
  {
    name: "Priya Shah",
    role: "Parent",
    review:
      "I can easily monitor my child's progress and stay updated with attendance and test results.",
  },
  {
    name: "Amit Joshi",
    role: "Teacher",
    review:
      "Managing attendance and student performance has become incredibly efficient.",
  },
];

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-purple-50/30 to-white" />

      <div className="container relative mx-auto px-6">
        <FadeIn>
          <div className="text-center">
            <span className="rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              Testimonials
            </span>

            <h2 className="mt-6 text-4xl font-bold md:text-6xl">
              Trusted By
              <span className="block text-primary">
                Students, Parents & Teachers
              </span>
            </h2>
          </div>
        </FadeIn>

        <div className="mt-20 grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <FadeIn key={testimonial.name} delay={index * 0.15}>
              <div className="rounded-3xl border border-purple-100 bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-3 hover:shadow-purple-200">
                <div className="mb-4 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-primary text-primary"
                    />
                  ))}
                </div>

                <p className="mb-6 text-muted-foreground">
                  "{testimonial.review}"
                </p>

                <div>
                  <h4 className="font-bold">{testimonial.name}</h4>

                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
