import { ArrowUpRight } from "lucide-react";
import { Link } from "@/lib/i18n/navigation";
import type { AppLocale } from "@/lib/i18n/routing";
import type { Project } from "@/lib/types";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { ProjectImage } from "./ProjectImage";
import { TechBadge } from "./TechBadge";

type ProjectCardProps = {
  project: Project;
  locale: AppLocale;
  viewLabel: string;
  /** "feature" is the large bento tile: taller image, bigger title. */
  size?: "feature" | "default";
};

export function ProjectCard({ project, locale, viewLabel, size = "default" }: ProjectCardProps) {
  const t = useTranslations("projects");
  const title = locale === "es" ? project.titleEs : project.title;
  const summary = locale === "es" ? project.summaryEs : project.summary;
  const feature = size === "feature";

  return (
    <Link
      href={`/projects/${project.slug}`}
      locale={locale}
      className="tile group flex h-full flex-col gap-6 p-4 transition-[border-color,transform] duration-200 ease-out hover:border-[var(--accent)]/48 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] lg:p-6"
    >
      <div
        className={cn(
          "overflow-hidden rounded-2xl border border-[var(--border)]",
          feature ? "h-56 lg:h-auto lg:min-h-[416px] lg:flex-1" : "h-48 lg:h-56"
        )}
      >
        <ProjectImage
          src={project.thumbnail}
          alt={`${title} preview`}
          className={cn(
            "h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]",
            feature && "object-left"
          )}
        />
      </div>

      <div className={cn("flex flex-col gap-4 px-2", !feature && "flex-1")}>
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h3 className={cn("font-display font-medium tracking-tight", feature ? "text-3xl lg:text-4xl" : "text-2xl")}>
              {title}
            </h3>
            <div className="flex flex-wrap items-center gap-2 text-sm text-[var(--text-muted)]">
              <span>{project.year}</span>
              <span>{t(`category.${project.category}` as never)}</span>
              {project.parts?.length ? (
                <span className="inline-flex h-6 items-center rounded-full border border-[var(--border)] px-2 text-xs">
                  {t("parts_count", { count: project.parts.length })}
                </span>
              ) : null}
            </div>
          </div>
          <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-secondary)] transition-colors group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--bg-primary)]">
            <ArrowUpRight className="size-4" aria-hidden />
          </span>
        </div>

        <p className="max-w-prose text-sm leading-6 text-[var(--text-secondary)] lg:text-base">{summary}</p>

        <div className="mt-auto flex flex-wrap gap-2">
          {project.technologies.slice(0, feature ? 5 : 3).map((tech) => (
            <TechBadge key={tech}>{tech}</TechBadge>
          ))}
        </div>
        <span className="sr-only">{viewLabel}</span>
      </div>
    </Link>
  );
}
