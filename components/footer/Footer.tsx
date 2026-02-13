"use client";

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-4 gap-8 mb-8">
        <div className="col-span-2">
          <div className="mb-4">
            <Image
              src="/perk-logo-gold.svg"
              alt="Perk City"
              width={120}
              height={36}
              className="h-9 w-auto"
            />
          </div>
          <p className="max-w-sm text-sm">
            Your always-on local discovery platform. We help cities turn what businesses
            already post into a living guide that answers &quot;What should I do?&quot; anytime.
          </p>
        </div>
        <div>
          <h4 className="text-white font-bold mb-4">Platform</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="#pipeline" className="hover:text-white transition-colors">
                How It Works
              </Link>
            </li>
            <li>
              <Link href="#demo-video" className="hover:text-white transition-colors">
                See Demo
              </Link>
            </li>
            <li>
              <Link href="#dashboard" className="hover:text-white transition-colors">
                City Dashboard
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-4">Get Started</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="#pilot-signup" className="hover:text-white transition-colors">
                Join Pilot Program
              </Link>
            </li>
            <li>
              <a href="mailto:hello@perkcity.com" className="hover:text-white transition-colors">
                Contact Us
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 text-center text-xs border-t border-slate-800 pt-8">
        &copy; {new Date().getFullYear()} Perk City Inc. All rights reserved.
      </div>
    </footer>
  );
}
