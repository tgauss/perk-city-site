"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { Zap, ArrowDownRight, TrendingUp } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Legend
);

export default function ComparisonChart() {
  const chartRef = useRef(null);
  const isInView = useInView(chartRef, { once: true, margin: "-100px" });
  const [chartReady, setChartReady] = useState(false);

  useEffect(() => {
    if (isInView) {
      setChartReady(true);
    }
  }, [isInView]);

  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"],
    datasets: [
      {
        label: "Perk City (Always-On)",
        data: chartReady ? [20, 25, 60, 45, 55, 65, 90, 80] : [0, 0, 0, 0, 0, 0, 0, 0],
        borderColor: "#22c55e",
        backgroundColor: (context: { chart: { ctx: CanvasRenderingContext2D } }) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 400);
          gradient.addColorStop(0, "rgba(34, 197, 94, 0.25)");
          gradient.addColorStop(1, "rgba(34, 197, 94, 0)");
          return gradient;
        },
        borderWidth: 4,
        tension: 0.4,
        fill: true,
        pointRadius: 0,
      },
      {
        label: "Traditional Campaigns",
        data: chartReady ? [10, 10, 55, 10, 10, 10, 80, 10] : [0, 0, 0, 0, 0, 0, 0, 0],
        borderColor: "#ef4444",
        borderWidth: 2,
        borderDash: [5, 5],
        tension: 0.1,
        fill: false,
        pointRadius: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 1500,
      easing: "easeOutQuart" as const,
    },
    plugins: {
      legend: {
        position: "bottom" as const,
        labels: { usePointStyle: true },
      },
      tooltip: { enabled: false },
    },
    scales: {
      x: { grid: { display: false } },
      y: { display: false, min: 0, max: 100 },
    },
  };

  return (
    <section
      id="chart-section"
      className="py-24 bg-white overflow-hidden relative border-b border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-16 items-center">
          {/* Text Content */}
          <ScrollReveal className="lg:col-span-2">
            <span className="text-red-500 font-bold tracking-wider text-sm uppercase">
              The Reality of Campaigns
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-2 mb-6">
              When the promotion ends, the traffic stops.
            </h2>
            <p className="text-lg text-slate-600 mb-6">
              Most digital passports are built for a single event, like Restaurant
              Week. When that week is over, the app goes quiet, and you lose the
              users you worked hard to get.
            </p>
            <p className="text-lg text-slate-600 mb-8">
              <strong className="text-slate-900">
                Perk City works all year round.
              </strong>{" "}
              Because content is automatic, the feed is always fresh. This keeps
              residents engaged every day, not just during big events.
            </p>
          </ScrollReveal>

          {/* The Chart Visual */}
          <ScrollReveal delay={0.2} className="lg:col-span-3">
            <div
              ref={chartRef}
              className="bg-slate-50 rounded-3xl p-8 lg:p-12 border border-slate-200 shadow-xl relative"
            >
              <div className="h-[400px] w-full relative">
                <Line data={data} options={options} />

                {/* Custom HTML Markers */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={chartReady ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.8 }}
                  className="chart-marker marker-campaign"
                  style={{ top: "15%", left: "30%" }}
                >
                  <div className="flex items-center gap-1">
                    <Zap className="w-3 h-3" /> Campaign Starts
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={chartReady ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 1 }}
                  className="chart-marker marker-bad"
                  style={{ top: "75%", left: "45%" }}
                >
                  <div className="flex items-center gap-1">
                    <ArrowDownRight className="w-3 h-3" /> Traffic Drops to Zero
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={chartReady ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 1.2 }}
                  className="chart-marker marker-good"
                  style={{ top: "40%", left: "80%" }}
                >
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" /> Steady Growth
                  </div>
                </motion.div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
