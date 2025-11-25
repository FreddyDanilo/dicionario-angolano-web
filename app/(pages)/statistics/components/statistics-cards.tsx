import { LucideIcon } from "lucide-react";

interface StatItem {
  icon: LucideIcon;
  title: string;
  value: string;
  description: string;
  color: "blue" | "green" | "purple" | "orange";
}

interface Props {
  stats: StatItem[];
}

export function StatisticsCards({ stats }: Props) {
  const colorClasses = {
    blue: {
      bg: "bg-blue-50",
      border: "border-blue-200",
      icon: "text-blue-600",
      text: "text-blue-900",
    },
    green: {
      bg: "bg-green-50",
      border: "border-green-200",
      icon: "text-green-600",
      text: "text-green-900",
    },
    purple: {
      bg: "bg-purple-50",
      border: "border-purple-200",
      icon: "text-purple-600",
      text: "text-purple-900",
    },
    orange: {
      bg: "bg-orange-50",
      border: "border-orange-200",
      icon: "text-orange-600",
      text: "text-orange-900",
    },
  };

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => {
        const colors = colorClasses[stat.color];
        return (
          <div
            key={index}
            className={`${colors.bg} ${colors.border} rounded-xl border p-6`}
          >
            <div className="mb-4 flex items-center justify-between">
              <div
                className={`h-12 w-12 ${colors.bg} flex items-center justify-center rounded-xl`}
              >
                <stat.icon size={24} className={colors.icon} />
              </div>
            </div>

            <div className="space-y-2">
              <h3 className={`text-sm font-medium ${colors.text}`}>
                {stat.title}
              </h3>
              <p className={`text-2xl font-bold ${colors.text}`}>
                {stat.value}
              </p>
              <p className="text-xs text-gray-600">{stat.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
