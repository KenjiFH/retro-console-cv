import {
  Award,
  Bot,
  Brain,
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
  Wrench,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  Award,
  Bot,
  Brain,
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
  Wrench,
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
