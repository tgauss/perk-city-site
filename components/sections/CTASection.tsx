"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function CTASection() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send to your API
    setSubmitted(true);
  };

  return (
    <section id="cta" className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 grid-pattern opacity-10" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-orange-500/20 rounded-full blur-[120px]" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal className="text-center mb-12">
          <span className="text-orange-500 font-bold tracking-wider text-sm uppercase">
            Ready to Get Started?
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mt-2">
            Launch your city&apos;s local marketing superpower.
          </h2>
          <p className="text-lg text-slate-400 mt-4 max-w-2xl mx-auto">
            Join the cities already using Perk City to connect residents with local
            businesses. Start your 30-day pilot today.
          </p>
        </ScrollReveal>

        {!submitted ? (
          <ScrollReveal delay={0.2}>
            <motion.form
              onSubmit={handleSubmit}
              className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-3xl p-8 lg:p-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-slate-300 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                    placeholder="Jane Smith"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-slate-300 mb-2"
                  >
                    Work Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                    placeholder="jane@cityofexample.gov"
                  />
                </div>
              </div>
              <div className="mb-8">
                <label
                  htmlFor="city"
                  className="block text-sm font-medium text-slate-300 mb-2"
                >
                  City / Organization
                </label>
                <input
                  type="text"
                  id="city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  required
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  placeholder="Downtown Business Association"
                />
              </div>
              <motion.button
                type="submit"
                className="w-full bg-orange-600 hover:bg-orange-700 text-white py-4 px-8 rounded-xl font-bold text-lg flex items-center justify-center gap-2 shadow-lg shadow-orange-500/25 transition-all"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Start Your Pilot <ArrowRight className="w-5 h-5" />
              </motion.button>
              <p className="text-center text-slate-500 text-sm mt-4">
                No credit card required. We&apos;ll reach out within 24 hours.
              </p>
            </motion.form>
          </ScrollReveal>
        ) : (
          <motion.div
            className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-3xl p-12 text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <motion.div
              className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
            >
              <CheckCircle className="w-10 h-10 text-green-500" />
            </motion.div>
            <h3 className="text-2xl font-bold text-white mb-2">
              Thanks for your interest!
            </h3>
            <p className="text-slate-400">
              We&apos;ll be in touch within 24 hours to discuss your pilot program.
            </p>
          </motion.div>
        )}

        {/* Trust Signals */}
        <div className="mt-12 flex flex-wrap justify-center gap-8 text-slate-500 text-sm">
          <div className="flex items-center gap-2">
            <Send className="w-4 h-4" />
            24hr Response Time
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            No Long-term Commitment
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            Full Support Included
          </div>
        </div>
      </div>
    </section>
  );
}
