"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { track } from "@vercel/analytics";

const navLinks = [
  { href: "#demo-video", label: "See It" },
  { href: "#pipeline", label: "How It Works" },
  { href: "#dashboard", label: "Reporting" },
];

export default function Navbar() {
  const { scrollY } = useScroll();

  // Hide navbar until user scrolls past 150px
  const navY = useTransform(scrollY, [0, 150, 200], [-100, -100, 0]);
  const navOpacity = useTransform(scrollY, [0, 150, 200], [0, 0, 1]);

  const backgroundColor = useTransform(
    scrollY,
    [150, 250],
    ["rgba(255, 255, 255, 0.9)", "rgba(255, 255, 255, 0.95)"]
  );
  const borderOpacity = useTransform(scrollY, [150, 250], [0.5, 1]);

  return (
    <motion.nav
      style={{ backgroundColor, y: navY, opacity: navOpacity }}
      className="fixed w-full z-50 backdrop-blur-xl"
    >
      <motion.div
        style={{ opacity: borderOpacity }}
        className="absolute inset-x-0 bottom-0 h-px bg-slate-200"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/perk-logo-gold.svg"
              alt="Perk City"
              width={140}
              height={40}
              className="h-10 w-auto"
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-orange-600 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="flex items-center gap-4">
            <Link
              href="#pilot-signup"
              onClick={() => track("cta_click", { button: "join_pilot_nav", location: "navbar" })}
              className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2.5 rounded-xl text-sm font-bold transition-all shadow-lg hover:shadow-orange-200 hover:-translate-y-0.5"
            >
              Join Pilot
            </Link>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
