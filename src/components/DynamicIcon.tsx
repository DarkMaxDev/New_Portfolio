import {
  Code2,
  Globe,
  Gamepad2,
  Database,
  Cpu,
  Terminal,
  Layers,
  Smartphone,
  Bot,
  Sparkles,
  Server,
  FolderGit2,
  type LucideProps,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<LucideProps>> = {
  Code2,
  Globe,
  Gamepad2,
  Database,
  Cpu,
  Terminal,
  Layers,
  Smartphone,
  Bot,
  Sparkles,
  Server,
  FolderGit2,
};

export const AVAILABLE_ICON_NAMES = Object.keys(ICON_MAP);

export function DynamicIcon({ name, ...props }: { name: string } & LucideProps) {
  const IconComponent = ICON_MAP[name] || Code2;
  return <IconComponent {...props} />;
}
