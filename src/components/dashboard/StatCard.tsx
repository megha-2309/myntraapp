import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  variant?: "default" | "primary" | "secondary";
}

const StatCard = ({ icon: Icon, label, value, trend, variant = "default" }: StatCardProps) => {
  return (
    <div
      className={cn(
        "p-4 rounded-2xl shadow-card animate-fade-in",
        variant === "primary" && "gradient-primary text-primary-foreground",
        variant === "secondary" && "bg-secondary text-secondary-foreground",
        variant === "default" && "bg-card"
      )}
    >
      <div className="flex items-start justify-between mb-2">
        <div
          className={cn(
            "w-10 h-10 rounded-xl flex items-center justify-center",
            variant === "default" ? "bg-primary/10" : "bg-primary-foreground/20"
          )}
        >
          <Icon
            className={cn(
              "w-5 h-5",
              variant === "default" ? "text-primary" : "text-current"
            )}
          />
        </div>
        {trend && (
          <span
            className={cn(
              "text-xs font-medium px-2 py-1 rounded-full",
              variant === "default"
                ? trend.isPositive
                  ? "bg-success/10 text-success"
                  : "bg-destructive/10 text-destructive"
                : "bg-primary-foreground/20"
            )}
          >
            {trend.isPositive ? "+" : ""}{trend.value}%
          </span>
        )}
      </div>
      <p
        className={cn(
          "text-xs mb-1",
          variant === "default" ? "text-muted-foreground" : "opacity-80"
        )}
      >
        {label}
      </p>
      <p className="text-xl font-bold">{value}</p>
    </div>
  );
};

export default StatCard;
