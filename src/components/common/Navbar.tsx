"use client";

import Link from "next/link";
import { GraduationCap, Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const navLinks = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Features",
    href: "/features",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-purple-100/60 bg-white/70 backdrop-blur-2xl">
      <div className="container mx-auto flex h-20 items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white shadow-lg shadow-primary/20 transition-transform duration-300 group-hover:scale-105">
            <GraduationCap className="h-5 w-5" />
          </div>

          <div>
            <h1 className="font-bold">PV Vidhyapeeth</h1>

            <p className="text-xs text-muted-foreground">
              Student Success Platform
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-medium text-muted-foreground transition-all duration-300 hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Button
            asChild
            size="lg"
            className="rounded-xl shadow-lg shadow-primary/20 transition-all duration-300 hover:scale-105"
          >
            <Link href="/login">Get Started</Link>
          </Button>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-xl border border-purple-100 bg-white shadow-sm"
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-[320px] border-l border-purple-100 bg-white p-0"
            >
              <div className="flex h-full flex-col">
                {/* Header */}

                <div className="border-b border-purple-100 p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-fuchsia-600 text-white shadow-lg">
                      <GraduationCap className="h-6 w-6" />
                    </div>

                    <div>
                      <h2 className="text-lg font-bold">PV Vidhyapeeth</h2>

                      <p className="text-xs text-muted-foreground">
                        Student Success Platform
                      </p>
                    </div>
                  </div>
                </div>

                {/* Navigation */}

                <div className="px-4 pt-6">
                  <div className="space-y-3">
                    {navLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="flex h-14 items-center rounded-2xl bg-purple-50 px-5 font-medium transition-all duration-300 hover:bg-purple-100 hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>

                    
                {/* CTA */}

                <div className="mt-auto p-4">
                  <Button
                    asChild
                    size="lg"
                    className="h-14 w-full rounded-2xl bg-gradient-to-r from-purple-600 to-fuchsia-600 text-base shadow-lg shadow-purple-300"
                  >
                    <Link href="/login">Get Started</Link>
                  </Button>

                  <p className="mt-3 text-center text-xs text-muted-foreground">
                    Empowering students through data-driven learning
                  </p>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
