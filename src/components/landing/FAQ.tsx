import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQ() {
  return (
    <section className="py-32 bg-purple-50/50">
      <div className="container mx-auto max-w-4xl px-6">
        <div className="text-center">
          <span className="rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            FAQ
          </span>

          <h2 className="mt-6 text-4xl font-bold md:text-5xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-16">
          <Accordion type="single" collapsible>
            <AccordionItem value="item-1">
              <AccordionTrigger>
                How does attendance tracking work?
              </AccordionTrigger>
              <AccordionContent>
                Teachers can mark attendance daily while students and parents
                can monitor attendance records in real time.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger>
                Can parents monitor performance?
              </AccordionTrigger>
              <AccordionContent>
                Yes. Parents get access to attendance, test results, and student
                achievements.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger>Is student data secure?</AccordionTrigger>
              <AccordionContent>
                Role-based access ensures students, parents, and teachers only
                access relevant information.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4">
              <AccordionTrigger>Can achievements be managed?</AccordionTrigger>
              <AccordionContent>
                Students can maintain portfolios while teachers verify
                achievements and extracurricular activities.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </section>
  );
}
