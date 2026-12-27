import type { AppLocale } from "@/lib/i18n/routing";
import type { Experience } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ScrollAnimation } from "./ScrollAnimation";

type ExperienceTimelineProps = {
  entries: Experience[];
  locale: AppLocale;
};

function formatMonth(value: string, locale: AppLocale) {
  const [year, month] = value.split("-").map(Number);
  return new Intl.DateTimeFormat(locale, { month: "short", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(year, month - 1, 1)),
  );
}

/** Vertical, ordered timeline of work history (most recent end date first). */
export function ExperienceTimeline({ entries, locale }: ExperienceTimelineProps) {
  const isSpanish = locale === "es";

  return (
    <ol className="relative flex flex-col gap-12">
      <span className="absolute inset-y-2 left-2 w-px bg-[var(--border)]" aria-hidden />
      {entries.map((entry, index) => {
        const role = isSpanish ? entry.roleEs : entry.role;
        const company = isSpanish ? (entry.companyEs ?? entry.company) : entry.company;
        const workType = isSpanish ? entry.workTypeEs : entry.workType;
        const highlights = isSpanish ? entry.highlightsEs : entry.highlights;

        return (
          <ScrollAnimation key={entry.id} as="li" delay={index * 0.08} className="relative flex flex-col gap-4 pl-10">
            <span
              className={cn(
                "absolute left-0 top-2 size-4 rounded-full border-2",
                entry.featured
                  ? "border-[var(--accent)] bg-[var(--accent)]"
                  : "border-[var(--border-strong)] bg-[var(--bg-secondary)]",
              )}
              aria-hidden
            />
            <div className="flex flex-col gap-2">
              <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between md:gap-6">
                <h3 className="font-display text-2xl font-medium tracking-tight text-[var(--text-primary)]">{role}</h3>
                <p className="shrink-0 text-sm text-[var(--text-secondary)]">
                  <time dateTime={entry.start}>{formatMonth(entry.start, locale)}</time>
                  {" – "}
                  <time dateTime={entry.end}>{formatMonth(entry.end, locale)}</time>
                </p>
              </div>
              <p className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-[var(--text-muted)]">
                <span className="text-[var(--text-secondary)]">{company}</span>
                <span>{entry.location}</span>
                {workType ? <span>{workType}</span> : null}
              </p>
            </div>
            <ul className="flex flex-col gap-2 text-[var(--text-secondary)]">
              {highlights.map((item) => (
                <li key={item} className="flex gap-4 leading-6">
                  <span className="mt-2 size-2 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </ScrollAnimation>
        );
      })}
    </ol>
  );
}
