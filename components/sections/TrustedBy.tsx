"use client";

import { Building2, Landmark, Mountain, Store } from "lucide-react";

const icons = {
  Building2,
  Landmark,
  Mountain,
  Store,
};

const logos = [
  { name: "Downtown Inc.", icon: "Building2" as const },
  { name: "City Chamber", icon: "Landmark" as const },
  { name: "Visit Metro", icon: "Mountain" as const },
  { name: "Shop Local", icon: "Store" as const },
];

export default function TrustedBy() {
  return (
    <section className="py-10 border-y border-slate-100 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs text-slate-400 uppercase font-bold tracking-widest mb-6">
          Powering The Future of Local Commerce
        </p>
        <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
          {logos.map((logo) => {
            const Icon = icons[logo.icon];
            return (
              <div
                key={logo.name}
                className="text-xl font-bold text-slate-600 flex items-center gap-2"
              >
                <Icon className="w-6 h-6" />
                {logo.name}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
