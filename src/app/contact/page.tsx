import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";

import { Mail, Phone, MapPin, Clock } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden py-32">
          <div className="absolute inset-0 bg-gradient-to-b from-purple-50 via-white to-purple-100" />

          <div className="container relative mx-auto px-6 text-center">
            <span className="rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              Contact Us
            </span>

            <h1 className="mt-8 text-5xl font-bold md:text-7xl">
              Let's Build Better
              <span className="block text-primary">Learning Experiences</span>
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">
              Have questions about PV Vidhyapeeth LMS? We'd love to hear from
              you.
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="grid gap-10 lg:grid-cols-2">
              {/* Form */}
              <div className="rounded-[32px] border bg-white p-8 shadow-sm">
                <h2 className="text-3xl font-bold">Send a Message</h2>

                <p className="mt-2 text-muted-foreground">
                  Fill out the form below and we'll get back to you.
                </p>

                <form className="mt-8 space-y-5">
                  <Input placeholder="Full Name" />

                  <Input type="email" placeholder="Email Address" />

                  <Input placeholder="Subject" />

                  <Textarea
                    placeholder="Your Message..."
                    className="min-h-[150px]"
                  />

                  <Button size="lg" className="w-full">
                    Send Message
                  </Button>
                </form>
              </div>

              {/* Info Cards */}
              <div className="space-y-6">
                <div className="rounded-[32px] border bg-white p-8 shadow-sm">
                  <Mail className="mb-4 h-10 w-10 text-primary" />

                  <h3 className="text-2xl font-bold">Email</h3>

                  <p className="mt-2 text-muted-foreground">
                    support@pvvidhyapeeth.com
                  </p>
                </div>

                <div className="rounded-[32px] border bg-white p-8 shadow-sm">
                  <Phone className="mb-4 h-10 w-10 text-primary" />

                  <h3 className="text-2xl font-bold">Phone</h3>

                  <p className="mt-2 text-muted-foreground">+91 98765 43210</p>
                </div>

                <div className="rounded-[32px] border bg-white p-8 shadow-sm">
                  <MapPin className="mb-4 h-10 w-10 text-primary" />

                  <h3 className="text-2xl font-bold">Address</h3>

                  <p className="mt-2 text-muted-foreground">
                    PV Vidhyapeeth Campus, Gujarat, India
                  </p>
                </div>

                <div className="rounded-[32px] border bg-white p-8 shadow-sm">
                  <Clock className="mb-4 h-10 w-10 text-primary" />

                  <h3 className="text-2xl font-bold">Working Hours</h3>

                  <p className="mt-2 text-muted-foreground">
                    Monday - Saturday
                    <br />
                    9:00 AM - 6:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Placeholder */}
        <section className="pb-24">
          <div className="container mx-auto px-6">
            <div className="flex h-[400px] items-center justify-center rounded-[40px] border bg-gradient-to-br from-purple-100 to-purple-50">
              <div className="text-center">
                <MapPin className="mx-auto h-12 w-12 text-primary" />

                <h3 className="mt-4 text-3xl font-bold">Location Map</h3>

                <p className="mt-2 text-muted-foreground">
                  Google Maps integration can be added here later.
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
