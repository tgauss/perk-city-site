"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FileCheck, Cpu, Eye, Rocket } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const icons = { FileCheck, Cpu, Eye, Rocket };

const steps = [
  {
    week: "01",
    title: "Week 1: Connect",
    description: "We import your business list and connect to their social feeds.",
    icon: "FileCheck" as const,
    isHighlighted: false,
  },
  {
    week: "02",
    title: "Week 2: Populate",
    description:
      "The Perk Engine runs, building the initial database of offers and events.",
    icon: "Cpu" as const,
    isHighlighted: false,
  },
  {
    week: "03",
    title: "Week 3: Review",
    description: "You review the feed. We set up partner accounts for DMOs/Cities.",
    icon: "Eye" as const,
    isHighlighted: false,
  },
  {
    week: "04",
    title: "Week 4: Launch",
    description: "Go live to residents with a fully populated city guide.",
    icon: "Rocket" as const,
    isHighlighted: true,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.5,
      ease: "easeOut" as const,
    },
  }),
};

export default function LaunchRoadmap() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900">
            From signed contract to live city in 30 days.
          </h2>
          <p className="text-slate-600 mt-4">
            We handle the heavy lifting. You just take the credit.
          </p>
        </ScrollReveal>

        <div ref={ref} className="grid md:grid-cols-4 gap-8">
          {steps.map((step, i) => {
            const Icon = icons[step.icon];
            return (
              <motion.div
                key={step.week}
                custom={i}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                variants={cardVariants}
                className={`relative p-6 rounded-2xl ${
                  step.isHighlighted
                    ? "bg-orange-600 shadow-lg shadow-orange-200 border border-orange-500 text-white"
                    : "bg-white shadow-sm border border-slate-100"
                }`}
              >
                <div
                  className={`text-6xl font-bold absolute top-2 right-4 -z-0 ${
                    step.isHighlighted ? "text-orange-500" : "text-slate-100"
                  }`}
                >
                  {step.week}
                </div>
                <div className="relative z-10">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${
                      step.isHighlighted
                        ? "bg-white text-orange-600"
                        : "bg-slate-900 text-white"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4
                    className={`font-bold mb-1 ${
                      step.isHighlighted ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {step.title}
                  </h4>
                  <p
                    className={`text-sm ${
                      step.isHighlighted ? "text-orange-100" : "text-slate-500"
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
