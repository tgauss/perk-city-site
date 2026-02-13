"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Instagram, Sparkles, Users } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const steps = [
  {
    icon: Instagram,
    title: "Businesses Share",
    description: "They post to Instagram, Facebook, or their website just like they do today.",
    highlight: "No new tools to learn.",
    highlightColor: "text-blue-600",
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    icon: Sparkles,
    title: "We Curate",
    description: "Our engine filters out the clutter. We organize everything by",
    highlight: "Location & Category.",
    highlightColor: "text-orange-600",
    iconBg: "bg-orange-50",
    iconColor: "text-orange-600",
  },
  {
    icon: Users,
    title: "Locals Discover",
    description: "Residents and visitors see what's happening nearby—today, tomorrow, every day.",
    highlight: "A reason to explore daily.",
    highlightColor: "text-green-600",
    iconBg: "bg-green-50",
    iconColor: "text-green-600",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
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

export default function SimplicityFlow() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="simplicity" className="py-24 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <span className="text-orange-600 font-bold tracking-wider text-sm uppercase">
            Simple for Everyone
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mt-2">
            The local feed everyone wants.
          </h2>
          <p className="text-lg text-slate-600 mt-4 max-w-2xl mx-auto">
            We take the content businesses are already creating and turn it into a
            simple, searchable guide that helps everyone win. It&apos;s like social
            media, but only for your city.
          </p>
        </ScrollReveal>

        {/* Flow Visual */}
        <div ref={ref} className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-1 bg-gradient-to-r from-blue-100 via-orange-100 to-green-100 z-0" />

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                custom={i}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                variants={cardVariants}
                whileHover={{ y: -8 }}
                className="relative z-10 bg-white p-8 rounded-3xl border border-slate-100 shadow-xl group transition-shadow hover:shadow-2xl"
              >
                <motion.div
                  className={`w-16 h-16 ${step.iconBg} rounded-2xl flex items-center justify-center ${step.iconColor} mb-6 mx-auto shadow-sm`}
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Icon className="w-8 h-8" />
                </motion.div>
                <h3 className="text-xl font-bold text-slate-900 text-center mb-3">
                  {step.title}
                </h3>
                <p className="text-slate-500 text-center text-sm leading-relaxed">
                  {step.description}
                  <br />
                  <strong className={step.highlightColor}>{step.highlight}</strong>
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
