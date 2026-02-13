"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Utensils, Beer, Map, Check } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const icons = { Utensils, Beer, Map };

const campaigns = [
  {
    title: "Restaurant Week",
    description:
      "Launch in minutes to users who already check in daily. When the campaign ends, they stay—because the guide keeps updating.",
    stat: "3x Better Retention",
    icon: "Utensils" as const,
    hoverBorder: "hover:border-orange-500/50",
    iconHoverBg: "group-hover:bg-orange-500",
    statColor: "text-orange-400",
  },
  {
    title: "Ale Trails",
    description:
      "Gamified brewery crawls with badges and check-ins. Works year-round because users are already exploring.",
    stat: "Built-in Audience",
    icon: "Beer" as const,
    hoverBorder: "hover:border-blue-500/50",
    iconHoverBg: "group-hover:bg-blue-500",
    statColor: "text-blue-400",
  },
  {
    title: "Scavenger Hunts",
    description:
      "Drive families to parks and hidden gems. No cold-start problem—your community is already engaged.",
    stat: "Zero Ramp-up Time",
    icon: "Map" as const,
    hoverBorder: "hover:border-green-500/50",
    iconHoverBg: "group-hover:bg-green-500",
    statColor: "text-green-400",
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

export default function CampaignLayers() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="campaigns" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal className="text-center mb-16">
          <span className="text-orange-500 font-bold tracking-wider text-sm uppercase">
            And When Campaign Season Hits?
          </span>
          <h2 className="text-4xl font-bold mt-2">
            Your audience is already warmed up.
          </h2>
          <p className="text-lg text-slate-400 mt-4 max-w-2xl mx-auto">
            Restaurant Week? Shop Local Month? They work <em className="text-white">even better</em> when
            your community is already engaged year-round. Launch campaigns on top of an active user
            base—not cold audiences you have to rebuild every time.
          </p>
        </ScrollReveal>

        <div ref={ref} className="grid md:grid-cols-3 gap-8">
          {campaigns.map((campaign, i) => {
            const Icon = icons[campaign.icon];
            return (
              <motion.div
                key={campaign.title}
                custom={i}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                variants={cardVariants}
                className={`bg-slate-800 p-8 rounded-3xl border border-slate-700 ${campaign.hoverBorder} transition-colors group`}
              >
                <div
                  className={`w-14 h-14 bg-slate-700 rounded-xl flex items-center justify-center text-white mb-6 ${campaign.iconHoverBg} transition-colors`}
                >
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-2">{campaign.title}</h3>
                <p className="text-slate-400 text-sm mb-4">
                  {campaign.description}
                </p>
                <div
                  className={`flex items-center ${campaign.statColor} text-xs font-bold gap-1`}
                >
                  <Check className="w-3 h-3" /> {campaign.stat}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
