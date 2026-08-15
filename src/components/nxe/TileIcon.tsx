import {
  Award,
  Bot,
  Briefcase,
  Database,
  FlaskConical,
  Github,
  GraduationCap,
  HeartHandshake,
  Layers,
  Linkedin,
  Mail,
  Smartphone,
  User,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  Award,
  Bot,
  Briefcase,
  Database,
  FlaskConical,
  Github,
  Github,
  GraduationCap,
  HeartHandshake,
  Layers,
  Linkedin,
  Mail,
  Smartphone,
  User,
};

export function TileIcon({ name, size = 120 }: { name: string; size?: number }) {
  const Icon = map[name] ?? Layers;
  return (
    <Icon
      size={size}
      strokeWidth={1.1}
      className="text-white/85 drop-shadow-[0_6px_16px_oklch(0.2_0.05_150/0.55)]"
    />
  );
}
