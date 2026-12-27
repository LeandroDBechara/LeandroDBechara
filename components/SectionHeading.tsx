import type { ReactNode } from "react";

type SectionHeadingProps = {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  as?: "h1" | "h2";
};

export function SectionHeading({ title, subtitle, action, as: Tag = "h2" }: SectionHeadingProps) {
  return (
    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between lg:mb-12">
      <div className="flex max-w-2xl flex-col gap-2">
        <Tag className="font-display text-4xl font-medium tracking-tight lg:text-6xl">{title}</Tag>
        {subtitle ? <p className="text-base text-[var(--text-secondary)] lg:text-lg">{subtitle}</p> : null}
      </div>
      {action}
    </div>
  );
}
