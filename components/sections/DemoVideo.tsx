"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/ui/ScrollReveal";

const VIDEO_URL = "https://res.cloudinary.com/basis/video/upload/v1771004369/Perk%20City/Perk_City_-_Discover_Local.mp4";

export default function DemoVideo() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <section id="demo-video" className="py-16 md:py-24 bg-gradient-to-b from-white to-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-12 md:mb-16">
          <span className="text-orange-600 font-bold tracking-wider text-sm uppercase">
            See It In Action
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mt-2">
            Your city, in your pocket.
          </h2>
          <p className="text-base md:text-lg text-slate-600 mt-4 max-w-2xl mx-auto">
            Watch how easy it is to discover what&apos;s happening nearby—happy hours,
            events, sales, and more. All in one beautiful feed.
          </p>
        </ScrollReveal>

        {/* Phone Mockup with Video */}
        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            {/* Phone Frame */}
            <div className="relative w-[280px] md:w-[320px] lg:w-[360px]">
              {/* Phone outer shell */}
              <div className="relative bg-slate-900 rounded-[3rem] p-2 shadow-2xl shadow-slate-900/30">
                {/* Phone inner bezel */}
                <div className="relative bg-slate-800 rounded-[2.5rem] p-1">
                  {/* Screen container */}
                  <div className="relative bg-black rounded-[2.25rem] overflow-hidden">
                    {/* Notch / Dynamic Island */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20">
                      <div className="w-28 h-7 bg-black rounded-b-2xl flex items-center justify-center">
                        <div className="w-16 h-4 bg-slate-900 rounded-full" />
                      </div>
                    </div>

                    {/* Video container */}
                    <div className="relative aspect-[9/19.5] w-full bg-black">
                      {/* Video */}
                      <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        onCanPlay={() => setIsLoaded(true)}
                        className={`absolute inset-0 w-full h-full object-cover z-10 transition-opacity duration-500 ${
                          isLoaded ? "opacity-100" : "opacity-0"
                        }`}
                      >
                        <source src={VIDEO_URL} type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>

                      {/* Loading placeholder - hidden once video loads */}
                      <div
                        className={`absolute inset-0 bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center transition-opacity duration-500 ${
                          isLoaded ? "opacity-0 pointer-events-none" : "opacity-100"
                        }`}
                      >
                        <div className="text-center p-8">
                          <motion.div
                            className="w-12 h-12 mx-auto mb-3 rounded-full border-2 border-orange-500/30 border-t-orange-500"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          />
                          <p className="text-xs text-slate-400">Loading...</p>
                        </div>
                      </div>
                    </div>

                    {/* Home indicator */}
                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/30 rounded-full z-20" />
                  </div>
                </div>
              </div>

              {/* Decorative elements */}
              <motion.div
                className="absolute -right-12 top-1/4 w-24 h-24 bg-orange-200/50 rounded-full blur-2xl"
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <motion.div
                className="absolute -left-8 bottom-1/4 w-20 h-20 bg-blue-200/50 rounded-full blur-2xl"
                animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.7, 0.4] }}
                transition={{ duration: 5, repeat: Infinity, delay: 1 }}
              />
            </div>
          </motion.div>
        </div>

        {/* Feature callouts below */}
        <div className="mt-12 md:mt-16 grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-slate-900">Swipe</div>
            <div className="text-xs md:text-sm text-slate-500">Browse the feed</div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-orange-600">Tap</div>
            <div className="text-xs md:text-sm text-slate-500">Get details</div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-slate-900">Go</div>
            <div className="text-xs md:text-sm text-slate-500">Support local</div>
          </div>
        </div>
      </div>
    </section>
  );
}
