import {
  Wifi,
  Network,
  ShieldCheck,
  Cloud,
  Lock,
  LockOpen,
  BarChart3,
  Link2,
  Hotel,
  Wrench,
  Handshake,
  Phone,
  MessageSquare,
  CircleDollarSign,
  Video,
  Building2,
  Globe,
  Landmark,
  Monitor,
  Printer,
  ScanBarcode,
  Tv,
  UtensilsCrossed,
  ShoppingCart,
  Flower2,
  Zap,
  CreditCard,
  Store,
  Smartphone,
  Soup,
  TreePalm,
  HardDrive,
  RefreshCw,
  ScanSearch,
  KeyRound,
  ClipboardList,
  Target,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Emoji keys used in the service page data -> Lucide icons.
const ICONS: Record<string, LucideIcon> = {
  "📶": Wifi,
  "🔀": Network,
  "🛡️": ShieldCheck,
  "☁️": Cloud,
  "🔒": Lock,
  "🔓": LockOpen,
  "📊": BarChart3,
  "🔗": Link2,
  "🏨": Hotel,
  "🔧": Wrench,
  "🤝": Handshake,
  "📞": Phone,
  "💬": MessageSquare,
  "💰": CircleDollarSign,
  "📹": Video,
  "🏢": Building2,
  "🌍": Globe,
  "🌐": Globe,
  "🏛️": Landmark,
  "🖥️": Monitor,
  "🖨️": Printer,
  "📟": ScanBarcode,
  "📺": Tv,
  "🍽️": UtensilsCrossed,
  "🛒": ShoppingCart,
  "💆": Flower2,
  "⚡": Zap,
  "💳": CreditCard,
  "🏪": Store,
  "📱": Smartphone,
  "🍜": Soup,
  "🏖️": TreePalm,
  "💾": HardDrive,
  "🔄": RefreshCw,
  "🔍": ScanSearch,
  "🔐": KeyRound,
  "📋": ClipboardList,
  "🎯": Target,
};

export function ServiceIcon({
  icon,
  size = "md",
  className,
}: {
  icon: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const Cmp = ICONS[icon];
  const box = size === "sm" ? "w-9 h-9 rounded-lg" : size === "lg" ? "w-14 h-14 rounded-2xl" : "w-11 h-11 rounded-xl";
  const glyph = size === "sm" ? "w-[18px] h-[18px]" : size === "lg" ? "w-7 h-7" : "w-[22px] h-[22px]";
  if (!Cmp) return <div className={cn("text-2xl", className)}>{icon}</div>;
  return (
    <div className={cn("inline-flex items-center justify-center bg-primary/10 text-primary", box, className)}>
      <Cmp className={glyph} strokeWidth={1.8} />
    </div>
  );
}
