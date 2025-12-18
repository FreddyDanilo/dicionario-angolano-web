import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  label: string;
  value: number | string;
  icon: LucideIcon;
  colorClass: string; // e.g., "bg-blue-100 text-blue-600"
}

export function StatsCard({
  label,
  value,
  icon: Icon,
  colorClass,
}: StatsCardProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 transition-shadow hover:shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div className={`rounded-lg p-2 ${colorClass}`}>
          <Icon size={24} />
        </div>
      </div>
      <div className="space-y-1">
        <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
        <p className="text-sm text-gray-500">{label}</p>
      </div>
    </div>
  );
}
