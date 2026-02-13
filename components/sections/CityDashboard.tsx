"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
} from "chart.js";
import { Line } from "react-chartjs-2";
import ScrollReveal from "@/components/ui/ScrollReveal";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement);

export default function CityDashboard() {
  const chartRef = useRef(null);
  const isInView = useInView(chartRef, { once: true });
  const [chartReady, setChartReady] = useState(false);

  useEffect(() => {
    if (isInView) setChartReady(true);
  }, [isInView]);

  const sparklineData = {
    labels: [1, 2, 3, 4, 5, 6, 7],
    datasets: [
      {
        data: chartReady ? [10, 25, 20, 40, 35, 50, 65] : [0, 0, 0, 0, 0, 0, 0],
        borderColor: "#3b82f6",
        borderWidth: 2,
        pointRadius: 0,
        tension: 0.4,
      },
    ],
  };

  const sparklineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 1000 },
    plugins: { legend: { display: false } },
    scales: { x: { display: false }, y: { display: false } },
  };

  return (
    <section
      id="dashboard"
      className="py-24 bg-white text-slate-900 overflow-hidden relative border-t border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-xl">
            <span className="text-blue-600 font-bold tracking-wider text-sm uppercase">
              Impact You Can Show
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold mt-2">
              Measurable impact you can report.
            </h2>
            <p className="text-slate-600 mt-4">
              Renewals depend on proof. Show activity by district, category, and campaign.
              Make sponsor value visible. Easy reporting for boards, sponsors, and member value.
            </p>
          </div>
          <div className="mt-6 md:mt-0 flex gap-4">
            <div className="text-right">
              <div className="text-sm text-slate-500 uppercase tracking-widest font-semibold">
                Visits
              </div>
              <motion.div
                className="text-3xl font-bold font-mono text-slate-900"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                12,405
              </motion.div>
            </div>
            <div className="w-px h-12 bg-slate-200" />
            <div className="text-right">
              <div className="text-sm text-slate-500 uppercase tracking-widest font-semibold">
                Redemptions
              </div>
              <motion.div
                className="text-3xl font-bold font-mono text-green-600"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                8,234
              </motion.div>
            </div>
          </div>
        </ScrollReveal>

        {/* The Dashboard UI */}
        <ScrollReveal delay={0.2}>
          <div className="bg-slate-900 rounded-xl border border-slate-800 p-1 shadow-2xl">
            <div className="bg-slate-900 rounded-lg overflow-hidden grid lg:grid-cols-4 min-h-[600px]">
              {/* Sidebar */}
              <div className="border-r border-slate-800 p-6 hidden lg:block text-white">
                <div className="text-xs font-bold text-slate-500 uppercase mb-4">
                  Views
                </div>
                <ul className="space-y-2 text-sm">
                  <li className="bg-blue-600/20 text-blue-400 px-3 py-2 rounded-lg font-bold border border-blue-600/30">
                    Live Heatmap
                  </li>
                  <li className="text-slate-400 px-3 py-2 hover:bg-slate-800 rounded-lg cursor-pointer transition-colors">
                    Merchant Performance
                  </li>
                  <li className="text-slate-400 px-3 py-2 hover:bg-slate-800 rounded-lg cursor-pointer transition-colors">
                    Visitor Origins
                  </li>
                </ul>
              </div>

              {/* Map Area */}
              <div ref={chartRef} className="lg:col-span-3 relative bg-slate-900">
                {/* Grid Pattern */}
                <div className="absolute inset-0 opacity-30">
                  <svg width="100%" height="100%">
                    <defs>
                      <pattern
                        id="mapGrid"
                        width="50"
                        height="50"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 50 0 L 0 0 0 50"
                          fill="none"
                          stroke="#334155"
                          strokeWidth="1"
                        />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#mapGrid)" />
                  </svg>
                </div>

                {/* Map Dots */}
                <div
                  className="map-dot"
                  style={{ top: "40%", left: "30%" }}
                />
                <div
                  className="map-dot"
                  style={{
                    top: "60%",
                    left: "60%",
                    background: "#3b82f6",
                    boxShadow: "0 0 10px #3b82f6",
                  }}
                />

                {/* Hotspot Card */}
                <motion.div
                  className="absolute top-1/3 left-1/3 bg-slate-800/90 backdrop-blur p-4 rounded-xl border border-slate-600 shadow-2xl"
                  initial={{ opacity: 0, y: 20 }}
                  animate={chartReady ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <motion.div
                      className="w-2 h-2 rounded-full bg-orange-500"
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                    <span className="text-xs font-bold text-white uppercase">
                      Hotspot Detected
                    </span>
                  </div>
                  <div className="text-sm font-bold text-white">
                    Downtown Arts District
                  </div>
                  <div className="text-xs text-slate-400 mt-1">
                    245 Check-ins in last hour
                  </div>
                  <div className="mt-2 h-8 w-32">
                    <Line data={sparklineData} options={sparklineOptions} />
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
