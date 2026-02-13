"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Instagram,
  Facebook,
  Globe,
  Sparkles,
  Utensils,
  Music,
  Briefcase,
  Tag,
  Calendar,
  MapPin,
  Clock,
} from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

// Messy social media posts (input)
const sourceItems = [
  {
    icon: Instagram,
    text: "🍔 Burger night!! Come thru 5-9pm 20% off everything #foodie #local",
    platform: "Instagram",
    bgClass: "bg-gradient-to-br from-pink-500 to-purple-600",
  },
  {
    icon: Facebook,
    text: "HIRING! Looking for servers & bartenders. DM us! 💼",
    platform: "Facebook",
    bgClass: "bg-gradient-to-br from-blue-500 to-blue-700",
  },
  {
    icon: Instagram,
    text: "Jazz trio tonight 7pm 🎷🎺 no cover!! #livemusic #downtown",
    platform: "Instagram",
    bgClass: "bg-gradient-to-br from-pink-500 to-purple-600",
  },
  {
    icon: Globe,
    text: "Fall menu is HERE! Pumpkin spice lattes + apple cider donuts 🍂",
    platform: "Website",
    bgClass: "bg-gradient-to-br from-emerald-500 to-teal-600",
  },
  {
    icon: Facebook,
    text: "50% OFF all coats this weekend only!! ❄️ #sale #shoplocal",
    platform: "Facebook",
    bgClass: "bg-gradient-to-br from-blue-500 to-blue-700",
  },
  {
    icon: Instagram,
    text: "Trivia Tuesday! 8pm, prizes, drink specials 🧠🍻",
    platform: "Instagram",
    bgClass: "bg-gradient-to-br from-pink-500 to-purple-600",
  },
];

// Clean, structured output cards
const outputItems = [
  {
    category: "HAPPY HOUR",
    title: "Burger Night Special",
    business: "The Local Grill",
    detail: "20% off • 5-9pm Today",
    icon: Utensils,
    color: "orange",
  },
  {
    category: "NOW HIRING",
    title: "Server & Bartender",
    business: "Downtown Tavern",
    detail: "Full-time • Apply now",
    icon: Briefcase,
    color: "blue",
  },
  {
    category: "LIVE MUSIC",
    title: "Jazz Trio Tonight",
    business: "The Blue Note",
    detail: "7pm • No cover",
    icon: Music,
    color: "purple",
  },
  {
    category: "SEASONAL",
    title: "Fall Menu Launch",
    business: "Corner Café",
    detail: "New items available",
    icon: Calendar,
    color: "amber",
  },
  {
    category: "FLASH SALE",
    title: "50% Off Winter Coats",
    business: "Main St. Boutique",
    detail: "This weekend only",
    icon: Tag,
    color: "green",
  },
  {
    category: "EVENT",
    title: "Trivia Tuesday",
    business: "O'Malley's Pub",
    detail: "8pm • Prizes & specials",
    icon: Calendar,
    color: "indigo",
  },
];

const colorMap: Record<string, { bg: string; text: string; border: string }> = {
  orange: { bg: "bg-orange-50", text: "text-orange-600", border: "border-orange-200" },
  blue: { bg: "bg-blue-50", text: "text-blue-600", border: "border-blue-200" },
  purple: { bg: "bg-purple-50", text: "text-purple-600", border: "border-purple-200" },
  amber: { bg: "bg-amber-50", text: "text-amber-600", border: "border-amber-200" },
  green: { bg: "bg-green-50", text: "text-green-600", border: "border-green-200" },
  indigo: { bg: "bg-indigo-50", text: "text-indigo-600", border: "border-indigo-200" },
};

type PipelineItem = {
  id: number;
  index: number;
  phase: "input" | "processing" | "output";
  lane: number;
};

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return isMobile;
}

export default function Pipeline() {
  const [items, setItems] = useState<PipelineItem[]>([]);
  const nextId = useRef(0);
  const laneIndex = useRef(0);
  const isMobile = useIsMobile();

  useEffect(() => {
    const interval = setInterval(() => {
      const index = Math.floor(Math.random() * sourceItems.length);
      const id = nextId.current++;
      const lane = laneIndex.current % 3;
      laneIndex.current++;

      setItems((prev) => [...prev, { id, index, phase: "input", lane }]);

      setTimeout(() => {
        setItems((prev) =>
          prev.map((item) =>
            item.id === id ? { ...item, phase: "processing" } : item
          )
        );
      }, 1800);

      setTimeout(() => {
        setItems((prev) =>
          prev.map((item) =>
            item.id === id ? { ...item, phase: "output" } : item
          )
        );
      }, 2600);

      setTimeout(() => {
        setItems((prev) => prev.filter((item) => item.id !== id));
      }, 6000);
    }, 1600);

    return () => clearInterval(interval);
  }, []);

  // Desktop: horizontal lanes (vertical positions)
  // Mobile: vertical lanes (horizontal positions)
  const desktopLanePositions = [25, 50, 75]; // % from top
  const mobileLanePositions = [20, 50, 80]; // % from left

  return (
    <section
      id="pipeline"
      className="py-16 md:py-24 bg-slate-900 text-white relative overflow-hidden border-t border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal className="text-center mb-8 md:mb-16">
          <span className="text-orange-500 font-bold tracking-wider text-sm uppercase">
            The Living Guide
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-2">
            365 days of local discovery.
          </h2>
          <p className="text-base md:text-lg text-slate-400 mt-4 max-w-3xl mx-auto">
            Forget waiting for Restaurant Week. Your city is doing something amazing <em className="text-white">right now</em>—happy
            hours, live music, flash sales, hiring events. We automatically transform the social posts businesses
            already share into a real-time guide that gives locals and visitors a reason to explore <em className="text-white">any day of the week</em>.
          </p>
        </ScrollReveal>

        {/* Animation Container */}
        <div className="relative h-[500px] md:h-[450px] w-full rounded-2xl md:rounded-3xl border border-slate-700 bg-gradient-to-br from-slate-800/80 to-slate-900/80 shadow-2xl overflow-hidden">
          {/* Background grid */}
          <div className="absolute inset-0 opacity-10">
            <div
              className="w-full h-full"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
          </div>

          {/* Flow lines - Desktop (horizontal) */}
          <div className="hidden md:block absolute inset-0 pointer-events-none">
            {desktopLanePositions.map((pos, i) => (
              <div
                key={i}
                className="absolute left-[10%] right-[10%] h-[2px] opacity-20"
                style={{
                  top: `${pos}%`,
                  background: "linear-gradient(90deg, transparent, rgba(249,115,22,0.5) 30%, rgba(249,115,22,0.5) 70%, transparent)",
                }}
              />
            ))}
          </div>

          {/* Flow lines - Mobile (vertical) */}
          <div className="md:hidden absolute inset-0 pointer-events-none">
            <div
              className="absolute top-[12%] bottom-[12%] left-1/2 -translate-x-1/2 w-[2px] opacity-30"
              style={{
                background: "linear-gradient(180deg, transparent, rgba(249,115,22,0.5) 20%, rgba(249,115,22,0.5) 80%, transparent)",
              }}
            />
          </div>

          {/* Top Label (Mobile) */}
          <div className="md:hidden absolute top-3 left-1/2 -translate-x-1/2 z-30">
            <div className="bg-slate-800/90 backdrop-blur rounded-lg px-4 py-2 border border-slate-700">
              <div className="text-[9px] font-bold text-slate-500 uppercase tracking-wider text-center">
                Social Feeds
              </div>
            </div>
          </div>

          {/* Left Label (Desktop) */}
          <div className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-30">
            <div className="bg-slate-800/90 backdrop-blur rounded-lg px-3 py-4 border border-slate-700">
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1 text-center">
                Input
              </div>
              <div className="text-xs font-bold text-slate-300 text-center">Social</div>
            </div>
          </div>

          {/* Center Processor - The "AI Brain" */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-40">
            {/* Outer glow rings */}
            <motion.div
              className="absolute inset-0 -m-4 md:-m-8 rounded-full border border-orange-500/20"
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.div
              className="absolute inset-0 -m-8 md:-m-16 rounded-full border border-orange-500/10"
              animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0, 0.3] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            />

            {/* Main processor orb */}
            <motion.div
              className="w-20 h-20 md:w-28 md:h-28 rounded-full bg-gradient-to-br from-orange-500 via-orange-600 to-amber-600 shadow-[0_0_40px_rgba(249,115,22,0.5)] md:shadow-[0_0_60px_rgba(249,115,22,0.5)] flex items-center justify-center"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <div className="w-16 h-16 md:w-22 md:h-22 rounded-full bg-slate-900/40 backdrop-blur flex flex-col items-center justify-center">
                <Sparkles className="w-5 h-5 md:w-7 md:h-7 text-white mb-0.5" />
                <div className="text-[7px] md:text-[9px] font-bold text-white/90 uppercase tracking-wider">
                  AI Engine
                </div>
              </div>
            </motion.div>

            {/* Processing particles */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1.5 h-1.5 md:w-2 md:h-2 bg-orange-400 rounded-full"
                style={{
                  top: "50%",
                  left: "50%",
                  marginTop: "-3px",
                  marginLeft: "-3px",
                }}
                animate={{
                  x: [0, Math.cos((i * 60 * Math.PI) / 180) * 40],
                  y: [0, Math.sin((i * 60 * Math.PI) / 180) * 40],
                  opacity: [1, 0],
                  scale: [1, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.25,
                }}
              />
            ))}
          </div>

          {/* Right Label (Desktop) */}
          <div className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-30">
            <div className="bg-slate-800/90 backdrop-blur rounded-lg px-3 py-4 border border-slate-700">
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1 text-center">
                Output
              </div>
              <div className="text-xs font-bold text-slate-300 text-center">Directory</div>
            </div>
          </div>

          {/* Bottom Label (Mobile) */}
          <div className="md:hidden absolute bottom-3 left-1/2 -translate-x-1/2 z-30">
            <div className="bg-slate-800/90 backdrop-blur rounded-lg px-4 py-2 border border-slate-700">
              <div className="text-[9px] font-bold text-slate-500 uppercase tracking-wider text-center">
                City Directory
              </div>
            </div>
          </div>

          {/* Animated Items */}
          <AnimatePresence>
            {items.map((item) => {
              const source = sourceItems[item.index];
              const output = outputItems[item.index];
              const Icon = source.icon;
              const OutputIcon = output.icon;
              const colors = colorMap[output.color];

              // MOBILE: Vertical flow (top to bottom)
              if (isMobile) {
                const laneX = mobileLanePositions[item.lane];

                if (item.phase === "input") {
                  return (
                    <motion.div
                      key={`input-${item.id}`}
                      className="absolute z-20"
                      style={{ left: `${laneX}%` }}
                      initial={{
                        top: "8%",
                        x: "-50%",
                        opacity: 0,
                        scale: 0.8,
                        rotate: -5,
                      }}
                      animate={{
                        top: "32%",
                        opacity: 1,
                        scale: 1,
                        rotate: 0,
                      }}
                      exit={{ opacity: 0, scale: 0.5 }}
                      transition={{ duration: 1.8, ease: "easeOut" }}
                    >
                      <div className="bg-slate-800 border border-slate-600 rounded-lg p-2 w-[85px] shadow-xl">
                        <div className="flex items-center gap-1 mb-1">
                          <div
                            className={`w-4 h-4 rounded ${source.bgClass} flex items-center justify-center`}
                          >
                            <Icon className="w-2.5 h-2.5 text-white" />
                          </div>
                          <span className="text-[7px] font-semibold text-slate-400 truncate">
                            {source.platform}
                          </span>
                        </div>
                        <p className="text-[8px] text-slate-300 leading-tight line-clamp-2">
                          {source.text}
                        </p>
                      </div>
                    </motion.div>
                  );
                }

                if (item.phase === "processing") {
                  return (
                    <motion.div
                      key={`processing-${item.id}`}
                      className="absolute z-20"
                      style={{ left: `${laneX}%` }}
                      initial={{
                        top: "32%",
                        x: "-50%",
                        opacity: 1,
                        scale: 1,
                      }}
                      animate={{
                        top: "50%",
                        y: "-50%",
                        x: "-50%",
                        left: "50%",
                        opacity: 0,
                        scale: 0.2,
                        rotate: 360,
                      }}
                      transition={{ duration: 0.8, ease: "easeIn" }}
                    >
                      <div className="w-8 h-8 bg-orange-500/60 rounded-full flex items-center justify-center">
                        <Sparkles className="w-4 h-4 text-orange-300" />
                      </div>
                    </motion.div>
                  );
                }

                // Output phase - mobile
                return (
                  <motion.div
                    key={`output-${item.id}`}
                    className="absolute z-20"
                    style={{ left: `${laneX}%` }}
                    initial={{
                      top: "50%",
                      x: "-50%",
                      y: "-50%",
                      left: "50%",
                      opacity: 0,
                      scale: 0.3,
                    }}
                    animate={{
                      top: "72%",
                      left: `${laneX}%`,
                      x: "-50%",
                      y: "0%",
                      opacity: 1,
                      scale: 1,
                    }}
                    exit={{ opacity: 0, top: "88%" }}
                    transition={{ duration: 3, ease: "easeOut" }}
                  >
                    <div
                      className={`bg-white rounded-lg p-2 w-[90px] shadow-xl border-2 ${colors.border}`}
                    >
                      <div className="flex items-start gap-1.5">
                        <div
                          className={`w-6 h-6 rounded ${colors.bg} flex items-center justify-center flex-shrink-0`}
                        >
                          <OutputIcon className={`w-3 h-3 ${colors.text}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div
                            className={`text-[6px] font-bold ${colors.text} uppercase tracking-wider`}
                          >
                            {output.category}
                          </div>
                          <div className="text-[8px] font-bold text-slate-900 truncate">
                            {output.title}
                          </div>
                          <div className="flex items-center gap-0.5 mt-0.5">
                            <MapPin className="w-2 h-2 text-slate-400" />
                            <span className="text-[6px] text-slate-500 truncate">
                              {output.business}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              }

              // DESKTOP: Horizontal flow (left to right)
              const laneY = desktopLanePositions[item.lane];

              if (item.phase === "input") {
                return (
                  <motion.div
                    key={`input-${item.id}`}
                    className="absolute z-20"
                    style={{ top: `${laneY}%` }}
                    initial={{
                      left: "5%",
                      y: "-50%",
                      opacity: 0,
                      rotate: -8,
                      scale: 0.8,
                    }}
                    animate={{
                      left: "28%",
                      opacity: 1,
                      rotate: Math.random() * 4 - 2,
                      scale: 1,
                    }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    transition={{ duration: 1.8, ease: "easeOut" }}
                  >
                    <div className="bg-slate-800 border border-slate-600 rounded-xl p-3 w-48 shadow-xl">
                      <div className="flex items-center gap-2 mb-2">
                        <div
                          className={`w-7 h-7 rounded-lg ${source.bgClass} flex items-center justify-center`}
                        >
                          <Icon className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-[10px] font-semibold text-slate-400">
                          {source.platform}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-300 leading-relaxed line-clamp-2">
                        {source.text}
                      </p>
                    </div>
                  </motion.div>
                );
              }

              if (item.phase === "processing") {
                return (
                  <motion.div
                    key={`processing-${item.id}`}
                    className="absolute z-20"
                    style={{ top: `${laneY}%` }}
                    initial={{
                      left: "28%",
                      y: "-50%",
                      opacity: 1,
                      scale: 1,
                    }}
                    animate={{
                      left: "50%",
                      x: "-50%",
                      y: "-50%",
                      opacity: 0,
                      scale: 0.2,
                      rotate: 360,
                    }}
                    transition={{ duration: 0.8, ease: "easeIn" }}
                  >
                    <div className="w-14 h-14 bg-orange-500/60 rounded-full flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-orange-300" />
                    </div>
                  </motion.div>
                );
              }

              // Output phase - desktop
              return (
                <motion.div
                  key={`output-${item.id}`}
                  className="absolute z-20"
                  style={{ top: `${laneY}%` }}
                  initial={{
                    left: "50%",
                    x: "-50%",
                    y: "-50%",
                    opacity: 0,
                    scale: 0.3,
                  }}
                  animate={{
                    left: "72%",
                    x: "0%",
                    y: "-50%",
                    opacity: 1,
                    scale: 1,
                  }}
                  exit={{ opacity: 0, left: "88%" }}
                  transition={{ duration: 3, ease: "easeOut" }}
                >
                  <div
                    className={`bg-white rounded-xl p-3 w-52 shadow-xl border-2 ${colors.border}`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-10 h-10 rounded-lg ${colors.bg} flex items-center justify-center flex-shrink-0`}
                      >
                        <OutputIcon className={`w-5 h-5 ${colors.text}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div
                          className={`text-[9px] font-bold ${colors.text} uppercase tracking-wider mb-0.5`}
                        >
                          {output.category}
                        </div>
                        <div className="text-sm font-bold text-slate-900 truncate">
                          {output.title}
                        </div>
                        <div className="flex items-center gap-1 mt-1">
                          <MapPin className="w-3 h-3 text-slate-400" />
                          <span className="text-[10px] text-slate-500 truncate">
                            {output.business}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 mt-0.5">
                          <Clock className="w-3 h-3 text-slate-400" />
                          <span className="text-[10px] text-slate-500">
                            {output.detail}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Stats below */}
        <div className="mt-6 md:mt-8 grid grid-cols-3 gap-3 md:gap-4 max-w-3xl mx-auto">
          <div className="text-center">
            <div className="text-xl md:text-2xl font-bold text-white">Every Day</div>
            <div className="text-[10px] md:text-xs text-slate-400">Fresh reasons to explore</div>
          </div>
          <div className="text-center">
            <div className="text-xl md:text-2xl font-bold text-orange-500">100% Auto</div>
            <div className="text-[10px] md:text-xs text-slate-400">No extra work for businesses</div>
          </div>
          <div className="text-center">
            <div className="text-xl md:text-2xl font-bold text-white">Always On</div>
            <div className="text-[10px] md:text-xs text-slate-400">Not just campaign weeks</div>
          </div>
        </div>
      </div>
    </section>
  );
}
