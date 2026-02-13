"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Download, Layers, Rocket } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const steps = [
  {
    number: "01",
    icon: Download,
    title: "Collect",
    description: "Pull in what businesses already post on Instagram, Facebook, and their websites.",
    color: "blue",
    iconBg: "bg-blue-500",
  },
  {
    number: "02",
    icon: Layers,
    title: "Organize",
    description: "AI turns messy posts into structured offers, events, specials, and highlights.",
    color: "orange",
    iconBg: "bg-orange-500",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Activate",
    description: "Publish to a live city feed and wallet pass your community can use instantly.",
    color: "green",
    iconBg: "bg-green-500",
  },
];

const stepVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.5,
      ease: "easeOut" as const,
    },
  }),
};

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 md:py-28 bg-white border-b border-slate-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <span className="text-orange-600 font-bold tracking-wider text-sm uppercase">
            Simple by Design
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mt-2">
            From posts to promotions, automatically.
          </h2>
          <p className="text-lg text-slate-600 mt-4 max-w-2xl mx-auto">
            Your city&apos;s story, organized and ready to act on.
          </p>
        </ScrollReveal>

        <div ref={ref} className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-16 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-blue-200 via-orange-200 to-green-200" />

          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  custom={i}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  variants={stepVariants}
                  className="text-center relative"
                >
                  {/* Step number */}
                  <div className="text-6xl font-bold text-slate-100 absolute -top-4 left-1/2 -translate-x-1/2 select-none">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <motion.div
                    className={`relative z-10 w-16 h-16 ${step.iconBg} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
