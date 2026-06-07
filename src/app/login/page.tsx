import Link from "next/link";
import { GraduationCap, ShieldCheck, Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Left Section */}
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-purple-600 via-violet-600 to-fuchsia-600 lg:flex lg:flex-col lg:justify-center lg:p-12">
        {/* Background Blobs */}
        <div className="absolute left-10 top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute bottom-10 right-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute right-40 top-40 h-40 w-40 rounded-full bg-fuchsia-300/20 blur-2xl" />

        <div className="relative z-10 text-white">
          <div className="flex items-center gap-3">
            <GraduationCap className="h-10 w-10" />
            <h1 className="text-3xl font-bold">PV Vidhyapeeth</h1>
          </div>

          <h2 className="mt-12 text-5xl font-bold leading-tight">
            Transform Learning Into
            <br />
            Measurable Success
          </h2>

          <p className="mt-6 max-w-lg text-lg text-white/80">
            Attendance tracking, performance analytics, student portfolios, and
            parent engagement — all in one intelligent platform.
          </p>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-2 gap-6">
            <div className="rounded-3xl bg-white/10 p-6 backdrop-blur-xl">
              <h3 className="text-4xl font-bold">1000+</h3>

              <p className="text-white/70">Students</p>
            </div>

            <div className="rounded-3xl bg-white/10 p-6 backdrop-blur-xl">
              <h3 className="text-4xl font-bold">95%</h3>

              <p className="text-white/70">Success Rate</p>
            </div>
          </div>

          {/* Role Chips */}
          <div className="mt-10 flex flex-wrap gap-3">
            <div className="rounded-full bg-white/10 px-4 py-2 text-sm backdrop-blur">
              Teacher Portal
            </div>

            <div className="rounded-full bg-white/10 px-4 py-2 text-sm backdrop-blur">
              Student Portal
            </div>

            <div className="rounded-full bg-white/10 px-4 py-2 text-sm backdrop-blur">
              Parent Portal
            </div>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="relative flex items-center justify-center bg-gradient-to-b from-white to-purple-50 px-6 py-12">
        <div className="absolute left-10 top-10 h-40 w-40 rounded-full bg-purple-200/40 blur-3xl" />
        <div className="absolute bottom-10 right-10 h-40 w-40 rounded-full bg-fuchsia-200/40 blur-3xl" />

        <div className="relative z-10 w-full max-w-md">
          {/* Mobile Logo */}
          <div className="mb-8 flex justify-center lg:hidden">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">PV Vidhyapeeth</span>
            </div>
          </div>

          {/* Glass Card */}
          <div className="rounded-[32px] border border-purple-100 bg-white/80 p-8 shadow-2xl backdrop-blur-xl">
            <div className="mb-8 text-center">
              <h2 className="text-4xl font-bold">Welcome Back</h2>

              <p className="mt-3 text-muted-foreground">
                Login to access your dashboard
              </p>
            </div>

            {/* Roles */}
            <div className="mb-8 flex justify-center gap-3">
              <div className="flex items-center gap-2 rounded-full bg-purple-100 px-3 py-2 text-xs font-medium text-primary">
                <Users className="h-3 w-3" />
                Student
              </div>

              <div className="flex items-center gap-2 rounded-full bg-purple-100 px-3 py-2 text-xs font-medium text-primary">
                <ShieldCheck className="h-3 w-3" />
                Teacher
              </div>

              <div className="flex items-center gap-2 rounded-full bg-purple-100 px-3 py-2 text-xs font-medium text-primary">
                <Users className="h-3 w-3" />
                Parent
              </div>
            </div>

            <form className="space-y-6">
              <div>
                <label className="mb-2 block text-sm font-medium">Email</label>

                <Input type="email" placeholder="Enter your email" />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Password
                </label>

                <Input type="password" placeholder="Enter your password" />
              </div>

              <Button className="w-full" size="lg">
                Login
              </Button>
            </form>

            <div className="mt-8 text-center text-sm text-muted-foreground">
              Need help?
              <Link
                href="/contact"
                className="ml-1 text-primary hover:underline"
              >
                Contact Support
              </Link>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/"
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
