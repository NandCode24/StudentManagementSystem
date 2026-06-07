import Link from "next/link";

import { GraduationCap, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-purple-100 bg-gradient-to-b from-white to-purple-50/40">
      <div className="container mx-auto px-6 py-20">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white shadow-lg shadow-primary/20">
                <GraduationCap className="h-5 w-5" />
              </div>

              <div>
                <h3 className="font-bold">PV Vidhyapeeth</h3>

                <p className="text-sm text-muted-foreground">LMS Platform</p>
              </div>
            </div>

            <p className="mt-5 text-muted-foreground">
              Empowering students through performance analytics, attendance
              tracking, and portfolio management.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 font-semibold">Quick Links</h4>

            <div className="flex flex-col gap-3">
              <Link href="/" className="transition-colors hover:text-primary">
                Home
              </Link>

              <Link
                href="/about"
                className="transition-colors hover:text-primary"
              >
                About
              </Link>

              <Link
                href="/features"
                className="transition-colors hover:text-primary"
              >
                Features
              </Link>

              <Link
                href="/contact"
                className="transition-colors hover:text-primary"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Platform */}
          <div>
            <h4 className="mb-4 font-semibold">Platform</h4>

            <div className="flex flex-col gap-3 text-muted-foreground">
              <p className="transition-colors hover:text-primary">
                Attendance Tracking
              </p>

              <p className="transition-colors hover:text-primary">
                Performance Analytics
              </p>

              <p className="transition-colors hover:text-primary">
                Student Portfolio
              </p>

              <p className="transition-colors hover:text-primary">
                Parent Monitoring
              </p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 font-semibold">Contact</h4>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary" />

                <span className="text-muted-foreground">
                  support@pvvidhyapeeth.com
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary" />

                <span className="text-muted-foreground">+91 98765 43210</span>
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-primary" />

                <span className="text-muted-foreground">Gujarat, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-purple-100 pt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} PV Vidhyapeeth. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
