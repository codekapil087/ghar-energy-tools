import {
  BadgeIndianRupee,
  BatteryCharging,
  CarFront,
  ChartNoAxesCombined,
  Clock3,
  Coins,
  Droplets,
  Gauge,
  PlugZap,
  ReceiptIndianRupee,
  Ruler,
  Scale,
  Snowflake,
  Sun,
  Wind
} from "lucide-react";

const icons = {
  badge: BadgeIndianRupee,
  battery: BatteryCharging,
  car: CarFront,
  chart: ChartNoAxesCombined,
  clock: Clock3,
  coins: Coins,
  droplets: Droplets,
  gauge: Gauge,
  plug: PlugZap,
  receipt: ReceiptIndianRupee,
  ruler: Ruler,
  scale: Scale,
  snowflake: Snowflake,
  sun: Sun,
  wind: Wind
};

export function ToolIcon({ name }: { name: string }) {
  const Icon = icons[name as keyof typeof icons] ?? Sun;
  return <Icon size={22} strokeWidth={1.8} aria-hidden="true" />;
}
