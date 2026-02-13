"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Building2, Store, Users, ChevronRight } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const stakeholders = [
  {
    icon: Building2,
    title: "For Chambers & DMOs",
    tagline: "Run more, manage less",
    description: "A program you can run with a small team. Get an always-on engine plus sponsor inventory and reporting—without the constant manual work.",
    benefits: ["Automated content curation", "Built-in sponsor placements", "Easy reporting for boards"],
    color: "orange",
    gradient: "from-orange-500 to-amber-500",
    bgLight: "bg-orange-50",
    borderHover: "hover:border-orange-300",
  },
  {
    icon: Store,
    title: "For Businesses",
    tagline: "Get discovered, keep the customer",
    description: "Ongoing visibility without extra work. Just keep posting what you already post—we handle the rest and help you build lasting customer relationships.",
    benefits: ["Zero extra work required", "Continuous visibility", "Direct customer connections"],
    color: "blue",
    gradient: "from-blue-500 to-indigo-500",
    bgLight: "bg-blue-50",
    borderHover: "hover:border-blue-300",
  },
  {
    icon: Users,
    title: "For Locals & Visitors",
    tagline: "One place to explore and earn",
    description: "A single app to discover what's happening, save favorites, check in, and get rewarded—always up to date, always something new.",
    benefits: ["Real-time local feed", "Rewards & perks", "Easy to use daily"],
    color: "green",
    gradient: "from-green-500 to-emerald-500",
    bgLight: "bg-green-50",
    borderHover: "hover:border-green-300",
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

export default function EverybodyWins() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-slate-50 to-transparent rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal className="text-center mb-16">
          <span className="text-green-600 font-bold tracking-wider text-sm uppercase">
            A Win-Win-Win
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mt-2">
            Everybody wins.
          </h2>
          <p className="text-lg text-slate-600 mt-4 max-w-2xl mx-auto">
            When the system works for everyone, everyone uses it. That&apos;s when the real magic happens.
          </p>
        </ScrollReveal>

        <div ref={ref} className="grid md:grid-cols-3 gap-8">
          {stakeholders.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                custom={i}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                variants={cardVariants}
                className={`bg-white rounded-3xl p-8 border-2 border-slate-100 ${item.borderHover} transition-all duration-300 hover:shadow-xl group`}
              >
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-6 shadow-lg`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>

                {/* Title & Tagline */}
                <h3 className="text-xl font-bold text-slate-900 mb-1">{item.title}</h3>
                <p className={`text-sm font-semibold text-${item.color}-600 mb-4`}>{item.tagline}</p>

                {/* Description */}
                <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                  {item.description}
                </p>

                {/* Benefits */}
                <ul className="space-y-2">
                  {item.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-2 text-sm text-slate-700">
                      <ChevronRight className={`w-4 h-4 text-${item.color}-500`} />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
