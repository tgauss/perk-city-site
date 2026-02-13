import {
  Coffee,
  Music,
  ShoppingBag,
  Utensils,
  MapPin,
  Instagram,
  Facebook,
  Globe,
  LucideIcon,
} from "lucide-react";

export type FeedCardData = {
  title: string;
  location: string;
  type: string;
  colorClass: string;
  bgClass: string;
  icon: LucideIcon;
};

export const feedCards: FeedCardData[] = [
  {
    title: "Morning Brew 20% Off",
    location: "Main St. Coffee",
    type: "Offer",
    colorClass: "text-orange-600",
    bgClass: "bg-orange-50",
    icon: Coffee,
  },
  {
    title: "Jazz in the Park",
    location: "Central City Park",
    type: "Event",
    colorClass: "text-purple-600",
    bgClass: "bg-purple-50",
    icon: Music,
  },
  {
    title: "Sidewalk Sale",
    location: "Downtown District",
    type: "Shop",
    colorClass: "text-blue-600",
    bgClass: "bg-blue-50",
    icon: ShoppingBag,
  },
  {
    title: "New Menu Launch",
    location: "The Bistro",
    type: "Food",
    colorClass: "text-red-600",
    bgClass: "bg-red-50",
    icon: Utensils,
  },
  {
    title: "Art Walk Check-in",
    location: "Gallery Row",
    type: "Activity",
    colorClass: "text-green-600",
    bgClass: "bg-green-50",
    icon: MapPin,
  },
];

export type RawPipelineItem = {
  icon: LucideIcon;
  text: string;
  colorClass: string;
  bgClass: string;
};

export type CleanPipelineItem = {
  tag: string;
  text: string;
  sub: string;
};

export const rawPipelineItems: RawPipelineItem[] = [
  {
    icon: Instagram,
    text: "Burger night!",
    colorClass: "text-pink-400",
    bgClass: "bg-pink-900",
  },
  {
    icon: Facebook,
    text: "Live music @ 7",
    colorClass: "text-blue-400",
    bgClass: "bg-blue-900",
  },
  {
    icon: Globe,
    text: "New Fall Menu",
    colorClass: "text-slate-400",
    bgClass: "bg-slate-700",
  },
  {
    icon: Instagram,
    text: "Flash Sale",
    colorClass: "text-pink-400",
    bgClass: "bg-pink-900",
  },
  {
    icon: Facebook,
    text: "Trivia Night",
    colorClass: "text-blue-400",
    bgClass: "bg-blue-900",
  },
];

export const cleanPipelineItems: CleanPipelineItem[] = [
  { tag: "OFFER", text: "Burger 20% Off", sub: "Food - 5pm" },
  { tag: "EVENT", text: "Jazz Trio Live", sub: "Music - 7pm" },
  { tag: "NEWS", text: "Seasonal Menu", sub: "Dining - Now" },
  { tag: "OFFER", text: "50% Off Coats", sub: "Retail - 1h" },
  { tag: "EVENT", text: "Pub Trivia", sub: "Fun - 8pm" },
];

export const trustedByLogos = [
  { name: "Downtown Inc.", icon: "Building2" as const },
  { name: "City Chamber", icon: "Landmark" as const },
  { name: "Visit Metro", icon: "Mountain" as const },
  { name: "Shop Local", icon: "Store" as const },
];

export const campaignCards = [
  {
    title: "Restaurant Week",
    description:
      'Create a specific "layer" for 10 days. Users check in to win prizes, but stay on the platform after it ends.',
    stat: "3x Retention",
    icon: "Utensils" as const,
    hoverColor: "hover:border-orange-500/50",
    iconHoverBg: "group-hover:bg-orange-500",
    statColor: "text-orange-400",
  },
  {
    title: "Ale Trails",
    description:
      "Permanent or seasonal trails. Gamify the experience with badges for visiting every brewery.",
    stat: "Always Live",
    icon: "Beer" as const,
    hoverColor: "hover:border-blue-500/50",
    iconHoverBg: "group-hover:bg-blue-500",
    statColor: "text-blue-400",
  },
  {
    title: "Scavenger Hunts",
    description:
      "Drive traffic to specific parks or hidden gems. Perfect for summer family engagement.",
    stat: "High Foot Traffic",
    icon: "Map" as const,
    hoverColor: "hover:border-green-500/50",
    iconHoverBg: "group-hover:bg-green-500",
    statColor: "text-green-400",
  },
];

export const roadmapSteps = [
  {
    week: "01",
    title: "Week 1: Connect",
    description:
      "We import your business list and connect to their social feeds.",
    icon: "FileCheck" as const,
    isHighlighted: false,
  },
  {
    week: "02",
    title: "Week 2: Populate",
    description:
      "The Perk Engine runs, building the initial database of offers and events.",
    icon: "Cpu" as const,
    isHighlighted: false,
  },
  {
    week: "03",
    title: "Week 3: Review",
    description:
      "You review the feed. We set up partner accounts for DMOs/Cities.",
    icon: "Eye" as const,
    isHighlighted: false,
  },
  {
    week: "04",
    title: "Week 4: Launch",
    description: "Go live to residents with a fully populated city guide.",
    icon: "Rocket" as const,
    isHighlighted: true,
  },
];
