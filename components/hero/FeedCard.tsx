"use client";

import { FeedCardData } from "@/lib/constants";

type FeedCardProps = {
  card: FeedCardData;
};

export default function FeedCard({ card }: FeedCardProps) {
  const Icon = card.icon;

  return (
    <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-100 flex items-center gap-3">
      <div
        className={`w-10 h-10 rounded-lg ${card.bgClass} flex items-center justify-center ${card.colorClass}`}
      >
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <div className={`text-[10px] font-bold ${card.colorClass} uppercase mb-0.5`}>
          {card.type}
        </div>
        <div className="text-sm font-bold text-slate-800 leading-tight">
          {card.title}
        </div>
        <div className="text-[10px] text-slate-400">{card.location}</div>
      </div>
    </div>
  );
}
