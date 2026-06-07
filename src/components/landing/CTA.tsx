import Link from "next/link";

import FadeIn from "@/components/common/FadeIn";
import { Button } from "@/components/ui/button";

export default function CTA() {
  return (
    <section className="py-32">
      <div className="container mx-auto px-6">
        <FadeIn>
          <div className="rounded-[40px] bg-gradient-to-r from-purple-600 via-violet-600 to-fuchsia-600 p-12 text-center text-white shadow-2xl transition-all duration-300 hover:scale-[1.01]">
            <h2 className="text-4xl font-bold md:text-6xl">
              Ready To Transform Learning?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/80">
              Join the future of student performance tracking, attendance
              monitoring, and academic growth.
            </p>

            <div className="mt-10 flex justify-center gap-4">
              <Button asChild variant="secondary" size="lg">
                <Link href="/login">Get Started</Link>
              </Button>

              <Button asChild variant="outline" size="lg">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
