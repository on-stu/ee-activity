import {
  Smartphone,
  Gamepad2,
  CloudSun,
  BookOpen,
  Clock,
  type LucideIcon,
} from "lucide-react"

const iconMap: Record<string, LucideIcon> = {
  Smartphone,
  Gamepad2,
  CloudSun,
  BookOpen,
  Clock,
}

export function getIcon(iconName: string): LucideIcon {
  return iconMap[iconName] || Smartphone
}

export const availableIcons = Object.keys(iconMap)

