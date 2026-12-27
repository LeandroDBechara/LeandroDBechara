import {
  Code2,
  Database,
  Globe,
  Gamepad2,
  Terminal,
  Container,
  Palette,
  Share2,
  FileCode,
  Box,
  Server,
  Layers,
  Braces,
  Cpu,
  ChartColumn,
  Map,
  Send,
  SquareKanban,
  Table2,
} from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  // Languages
  TypeScript: Code2,
  JavaScript: Code2,
  "C#": FileCode,
  HTML: Globe,
  CSS: Palette,
  SQL: Database,
  Python: Braces,

  // Data
  Databricks: Layers,
  "Apache Spark": Cpu,
  PySpark: Cpu,
  "Delta Lake": Database,
  "Unity Catalog": Database,
  "ETL/ELT": Share2,
  Medallion: Layers,
  "Power BI": ChartColumn,
  Tableau: ChartColumn,
  "Microsoft Excel": Table2,
  ArcGIS: Map,

  // Frameworks
  React: Box,
  "React Native": Box,
  "Next.js": Layers,
  Expo: Box,
  NestJS: Server,
  ".NET": Box,
  Unity: Gamepad2,

  // Backend & DB
  "Node.js": Terminal,
  Prisma: Database,
  PostgreSQL: Database,
  MySQL: Database,
  "SQL Server": Database,
  Supabase: Database,
  Docker: Container,

  // Tools
  Git: Share2,
  GitHub: Share2,
  Jira: SquareKanban,
  Postman: Send,
  Figma: Palette,
  "Tailwind CSS": Palette,
};

type TechBadgeProps = {
  children: string;
  className?: string;
};

export function TechBadge({ children, className }: TechBadgeProps) {
  const Icon = iconMap[children];

  return (
    <span
      className={cn(
        "inline-flex h-8 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-primary)]/60 px-4 text-xs text-[var(--text-secondary)]",
        className
      )}
    >
      {Icon && <Icon className="size-4 shrink-0 text-[var(--text-muted)]" />}
      {children}
    </span>
  );
}
