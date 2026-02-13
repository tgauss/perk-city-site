"use client";

import { motion } from "framer-motion";
import { Home, Map, Wallet, TrendingUp } from "lucide-react";
import FeedCard from "./FeedCard";
import { feedCards } from "@/lib/constants";

export default function PhoneMockup() {
  return (
    <div className="perspective-container hidden lg:block h-[700px] relative">
      <motion.div
        className="ticker-3d bg-white rounded-[2.5rem] border-8 border-slate-900 shadow-2xl overflow-hidden h-full relative w-[360px] mx-auto"
        whileHover={{ rotateY: -5, rotateX: 2, scale: 0.98 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      >
        {/* Header */}
        <div className="bg-white/95 backdrop-blur z-20 absolute top-0 w-full p-6 border-b border-slate-100">
          <div className="flex justify-between items-center mb-4">
            <div className="text-lg font-bold text-slate-900">Perk City</div>
            <div className="px-2 py-1 bg-green-100 text-green-700 text-[10px] font-bold rounded-full">
              LIVE
            </div>
          </div>
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            <span className="px-3 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-bold">
              Discover
            </span>
            <span className="px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold">
              Nearby
            </span>
            <span className="px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold">
              Events
            </span>
          </div>
        </div>

        {/* Infinite Scroll Content */}
        <div className="absolute inset-0 pt-32 pb-20 overflow-hidden bg-slate-50">
          <div className="animate-scroll-vertical px-4 space-y-3">
            {/* First set */}
            {feedCards.map((card, i) => (
              <FeedCard key={`card-1-${i}`} card={card} />
            ))}
            {/* Duplicate for seamless loop */}
            {feedCards.map((card, i) => (
              <FeedCard key={`card-2-${i}`} card={card} />
            ))}
          </div>
        </div>

        {/* Bottom Nav */}
        <div className="absolute bottom-0 w-full bg-white border-t border-slate-100 p-5 flex justify-around z-20">
          <Home className="w-6 h-6 text-orange-600" />
          <Map className="w-6 h-6 text-slate-300" />
          <Wallet className="w-6 h-6 text-slate-300" />
        </div>
      </motion.div>

      {/* Floating Stat Card */}
      <motion.div
        className="absolute top-1/3 -right-4 bg-white p-4 rounded-xl shadow-xl border border-slate-100 z-30 w-48"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="text-xs font-bold text-slate-400 uppercase mb-1">
          Impact Today
        </div>
        <div className="text-2xl font-bold text-slate-900">$14,205</div>
        <div className="text-xs text-green-600 font-bold flex items-center gap-1">
          <TrendingUp className="w-3 h-3" /> +12% vs avg
        </div>
      </motion.div>
    </div>
  );
}
