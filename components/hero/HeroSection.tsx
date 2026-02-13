"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Image from "next/image";
import { track } from "@vercel/analytics";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export default function HeroSection() {
  const scrollToSignup = () => {
    track("cta_click", { button: "join_pilot_hero", location: "hero" });
    document.getElementById("pilot-signup")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToDemo = () => {
    track("cta_click", { button: "see_demo", location: "hero" });
    document.getElementById("demo-video")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="relative min-h-[75vh] md:min-h-[85vh] flex items-center overflow-hidden">
      {/* Background Images */}
      {/* Desktop Image */}
      <div className="absolute inset-0 hidden md:block">
        <Image
          src="/Perk-City-Hero-Desktop-Header-Image.webp"
          alt="People enjoying local businesses with Perk City"
          fill
          className="object-cover object-center"
          priority
          quality={90}
        />
      </div>
      {/* Mobile Image */}
      <div className="absolute inset-0 md:hidden">
        <Image
          src="/Perk-City-Hero-Mobile-Header-Image.webp"
          alt="People enjoying local businesses with Perk City"
          fill
          className="object-cover object-center"
          priority
          quality={90}
        />
      </div>

      {/* Gradient Overlays for text readability */}
      {/* Desktop: gradient from left side where text is */}
      <div className="absolute inset-0 hidden md:block bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/20" />
      <div className="absolute inset-0 hidden md:block bg-gradient-to-t from-slate-900/60 via-transparent to-slate-900/40" />

      {/* Mobile: gradient from top where text is */}
      <div className="absolute inset-0 md:hidden bg-gradient-to-b from-slate-900/95 via-slate-900/70 to-slate-900/30" />

      {/* Content */}
      <div className="relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-0">
          <motion.div
            className="max-w-2xl space-y-6 lg:space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Badge */}
            <motion.div variants={itemVariants}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/20 backdrop-blur-sm border border-green-500/30 text-green-400 text-xs font-bold uppercase tracking-wide">
                <Sparkles className="w-3.5 h-3.5" />
                95% Autopilot
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] tracking-tight"
            >
              Put your city promotions on{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-400">
                autopilot.
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={itemVariants}
              className="text-lg sm:text-xl text-slate-200 max-w-xl leading-relaxed"
            >
              Perk City does 95% of the daily work by turning what businesses already post into an always-up-to-date guide that answers{" "}
              <span className="text-white font-semibold">&quot;What should I do?&quot;</span> anytime.
            </motion.p>

            {/* Micro line */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 text-sm font-medium text-slate-300">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                Always current
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-orange-400 rounded-full" />
                Always useful
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                Always fun
              </span>
            </motion.div>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 pt-2"
            >
              <motion.button
                onClick={scrollToSignup}
                className="bg-white text-slate-900 px-8 py-4 rounded-xl font-bold text-lg shadow-2xl flex items-center justify-center gap-2 group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Join the Pilot Program
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              <motion.button
                onClick={scrollToDemo}
                className="bg-white/10 backdrop-blur-sm text-white border border-white/20 px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-white/20 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                See It In Action
              </motion.button>
            </motion.div>

            {/* Trust indicator */}
            <motion.p variants={itemVariants} className="text-sm text-slate-300 pt-2">
              Now accepting <span className="font-semibold text-orange-400">WACE Members</span> for early access
            </motion.p>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade for smooth transition to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent z-10" />

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 hidden lg:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.div
          className="w-6 h-10 rounded-full border-2 border-white/50 flex justify-center pt-2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <div className="w-1.5 h-3 bg-white/70 rounded-full" />
        </motion.div>
      </motion.div>
    </header>
  );
}
