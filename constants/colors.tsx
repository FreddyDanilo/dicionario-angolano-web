import {
  BadgeDollarSignIcon,
  BookOpenTextIcon,
  BrainIcon,
  Clapperboard,
  EarthIcon,
  LaptopIcon,
} from "lucide-react";

export const COLORS = {
  history: {
    text: "text-purple-700",
    text_alternative: "text-purple-300",
    border: "border-purple-300",
    bg: "bg-purple-50",
    icon: <BookOpenTextIcon size={12} />,
  },
  curiosity: {
    text: "text-orange-700",
    text_alternative: "text-orange-300",
    border: "border-orange-300",
    bg: "bg-orange-50",
    icon: <BrainIcon size={12} />,
  },
  culture: {
    text: "text-red-700",
    text_alternative: "text-red-300",
    border: "border-red-300",
    bg: "bg-red-50",
    icon: <EarthIcon size={12} />,
  },
  technology: {
    text: "text-zinc-700",
    text_alternative: "text-zinc-300",
    border: "border-zinc-300",
    bg: "bg-zinc-50",
    icon: <LaptopIcon size={12} />,
  },
  economy: {
    text: "text-lime-700",
    text_alternative: "text-lime-300",
    border: "border-lime-300",
    bg: "bg-lime-50",
    icon: <BadgeDollarSignIcon size={12} />,
  },
  entertainment: {
    text: "text-sky-700",
    text_alternative: "text-sky-300",
    border: "border-sky-300",
    bg: "bg-sky-50",
    icon: <Clapperboard size={12} />,
  },
};

export type Color = keyof typeof COLORS;
