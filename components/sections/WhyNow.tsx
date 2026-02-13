"use client";

import { motion } from "framer-motion";
import { ArrowRight, TrendingDown, TrendingUp, Zap } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function WhyNow() {
  return (
    <section className="py-20 md:py-28 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - The Problem */}
          <ScrollReveal>
            <div className="bg-white rounded-3xl p-8 md:p-10 border border-slate-200 shadow-sm relative overflow-hidden">
              {/* Red accent */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 to-orange-500" />

              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                  <TrendingDown className="w-6 h-6 text-red-600" />
                </div>
                <span className="text-sm font-bold text-red-600 uppercase tracking-wider">The Problem</span>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                Most passport programs go quiet when the promo ends.
              </h3>

              <p className="text-slate-600 mb-6 leading-relaxed">
                You spend months planning Restaurant Week. It&apos;s a hit! But then it ends, the app goes silent, and
                you lose the audience you worked so hard to build. Next year, you start from scratch.
              </p>

              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2 text-red-600">
                  <span className="w-2 h-2 bg-red-500 rounded-full" />
                  Users churn
                </div>
                <div className="flex items-center gap-2 text-red-600">
                  <span className="w-2 h-2 bg-red-500 rounded-full" />
                  Momentum lost
                </div>
                <div className="flex items-center gap-2 text-red-600">
                  <span className="w-2 h-2 bg-red-500 rounded-full" />
                  Rebuild every time
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right - The Solution */}
          <ScrollReveal delay={0.2}>
            <div className="bg-slate-900 rounded-3xl p-8 md:p-10 text-white relative overflow-hidden">
              {/* Green accent */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-emerald-500" />

              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-green-400" />
                </div>
                <span className="text-sm font-bold text-green-400 uppercase tracking-wider">The Solution</span>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Perk City stays on, keeps the audience, and keeps businesses visible.
              </h3>

              <p className="text-slate-300 mb-6 leading-relaxed">
                Restaurant Week ends. Perk City keeps going. Your community stays engaged because there&apos;s
                always something new to discover. When your next campaign launches, your audience is already there, already active.
              </p>

              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2 text-green-400">
                  <span className="w-2 h-2 bg-green-500 rounded-full" />
                  Users stay
                </div>
                <div className="flex items-center gap-2 text-green-400">
                  <span className="w-2 h-2 bg-green-500 rounded-full" />
                  Momentum builds
                </div>
                <div className="flex items-center gap-2 text-green-400">
                  <span className="w-2 h-2 bg-green-500 rounded-full" />
                  Foundation stays
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Bottom tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-lg text-slate-600 mb-4">
            <span className="font-semibold text-slate-900">Promo weeks become easy</span> because the foundation is already running.
          </p>
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-orange-600">
            <Zap className="w-4 h-4" />
            Campaigns are layers. The foundation stays.
          </div>
        </motion.div>
      </div>
    </section>
  );
}
