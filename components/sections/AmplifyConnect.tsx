"use client";

import { motion } from "framer-motion";
import { Megaphone, ShieldCheck, Check, CheckCircle, Ticket, Shield } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function AmplifyConnect() {
  return (
    <section id="amplify" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-slate-50/50 skew-y-3 transform origin-top-left z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal className="text-center mb-16">
          <span className="text-orange-600 font-bold tracking-wider text-sm uppercase">
            Finally, a platform where everyone wins.
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mt-2">
            Businesses get seen. Locals find deals. No ads.
          </h2>
          <p className="text-lg text-slate-600 mt-4 max-w-2xl mx-auto">
            We&apos;ve built the network businesses wish existed and locals have been
            waiting for.
          </p>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
          {/* LEFT: For Businesses */}
          <ScrollReveal delay={0.1}>
            <motion.div
              className="bg-white rounded-3xl p-8 lg:p-12 border border-slate-100 shadow-xl h-full"
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6">
                <Megaphone className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Content that actually works.
              </h3>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Businesses spend hours creating social content that gets buried by
                algorithms. We make sure that hard work is actually seen by people
                nearby.
              </p>

              {/* Visual: Post getting amplified */}
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 relative overflow-hidden">
                <div className="flex items-center gap-3 mb-3 opacity-50">
                  <div className="w-8 h-8 rounded-full bg-slate-300" />
                  <div className="h-2 w-24 bg-slate-300 rounded" />
                </div>
                <div className="h-24 bg-slate-200 rounded-lg mb-3 opacity-50" />

                {/* Overlay Card */}
                <motion.div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 bg-white rounded-xl shadow-lg border border-blue-100 p-3"
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1.1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                      AMPLIFIED
                    </span>
                    <CheckCircle className="w-3 h-3 text-green-500" />
                  </div>
                  <div className="text-xs font-bold text-slate-900">
                    Reach: 100% of Locals
                  </div>
                  <div className="text-[10px] text-slate-500">
                    No ad spend required.
                  </div>
                </motion.div>
              </div>

              <ul className="mt-8 space-y-3">
                <li className="flex items-center gap-3 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-green-500" /> Hard work pays off
                  automatically
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-green-500" /> Meet actual customers,
                  not just &quot;followers&quot;
                </li>
              </ul>
            </motion.div>
          </ScrollReveal>

          {/* RIGHT: For Locals */}
          <ScrollReveal delay={0.2}>
            <motion.div
              className="bg-slate-900 rounded-3xl p-8 lg:p-12 text-white shadow-xl h-full"
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center text-orange-500 mb-6 border border-slate-700">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">
                A place to find real offers.
              </h3>
              <p className="text-slate-400 mb-8 leading-relaxed">
                Locals are tired of ads. We give them a clean map of deals, events,
                and businesses they can actually visit today. No junk.
              </p>

              {/* Visual: Shield blocking ads */}
              <div className="bg-slate-800 rounded-xl p-4 border border-slate-700 relative overflow-hidden h-48 flex items-center justify-center">
                {/* Flying Ads (Blocked) */}
                <div className="absolute left-4 top-4 bg-red-500/20 text-red-300 text-[10px] px-2 py-1 rounded border border-red-500/30 -rotate-12 opacity-50">
                  Buy Now!
                </div>
                <div className="absolute left-2 bottom-8 bg-red-500/20 text-red-300 text-[10px] px-2 py-1 rounded border border-red-500/30 rotate-6 opacity-50">
                  Click Me
                </div>

                {/* Shield Center */}
                <motion.div
                  className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center shadow-lg shadow-orange-500/50 z-10 relative"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Shield className="w-8 h-8 text-white" />
                </motion.div>

                {/* Safe Content Passing Through */}
                <motion.div
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white text-slate-900 text-xs px-3 py-2 rounded-lg font-bold shadow-lg"
                  animate={{ x: [10, 0, 10] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Ticket className="w-3 h-3 inline mr-1 text-blue-500" /> Concert
                  Tix
                </motion.div>
              </div>

              <ul className="mt-8 space-y-3">
                <li className="flex items-center gap-3 text-sm text-slate-300">
                  <Check className="w-4 h-4 text-orange-500" /> 100% Local Businesses
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-300">
                  <Check className="w-4 h-4 text-orange-500" /> Zero national ads or
                  spam
                </li>
              </ul>
            </motion.div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
