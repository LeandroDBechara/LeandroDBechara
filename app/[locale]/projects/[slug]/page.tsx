import { buttonClass } from "@/components/Button";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectGallery } from "@/components/ProjectGallery";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import { TechBadge } from "@/components/TechBadge";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";
import type { Project } from "@/lib/types";
import { Link } from "@/lib/i18n/navigation";
import type { AppLocale } from "@/lib/i18n/routing";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Download, FolderGit2, Layers } from "lucide-react";
import type { Metadata } from "next";

type ProjectDetailPageProps = {
  params: Promise<{ locale: AppLocale; slug: string }>;
};

export function generateStaticParams() {
  return getAllProjects().flatMap((project) => [
    { locale: "en", slug: project.slug },
    { locale: "es", slug: project.slug },
  ]);
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: locale === "es" ? "Proyecto no encontrado" : "Project not found",
    };
  }

  const title = locale === "es" ? project.titleEs : project.title;
  const summary = locale === "es" ? project.summaryEs : project.summary;

  return {
    title: `${title} | Leandro David Bechara`,
    description: summary,
  };
}

function TileHeading({ children }: { children: string }) {
  return <h2 className="font-display text-2xl font-medium tracking-tight lg:text-3xl">{children}</h2>;
}

function ItemList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2 text-[var(--text-secondary)]">
      {items.map((item) => (
        <li key={item} className="flex gap-4 rounded-2xl bg-[var(--bg-primary)]/60 px-4 py-4 leading-6">
          <span className="mt-2 size-2 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { locale, slug } = await params;
  const t = await getTranslations("projects");
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const title = locale === "es" ? project.titleEs : project.title;
  const summary = locale === "es" ? project.summaryEs : project.summary;
  const problem = locale === "es" ? project.problemEs : project.problem;
  const solution = locale === "es" ? project.solutionEs : project.solution;
  const challenges = locale === "es" ? project.challengesEs : project.challenges;
  const features = locale === "es" ? project.featuresEs : project.features;
  const architecture = locale === "es" ? project.architectureEs : project.architecture;
  const parent = project.parent ? getProjectBySlug(project.parent) : undefined;
  const parts = (project.parts ?? [])
    .map((partSlug) => getProjectBySlug(partSlug))
    .filter((part): part is Project => Boolean(part));

  return (
    <article className="section-spacing pb-24 lg:pb-32">
      <div className="container-width flex flex-col gap-4 lg:gap-6">
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/projects" locale={locale} className={buttonClass("ghost", "sm", "-ml-4")}>
            <ArrowLeft className="size-4" aria-hidden />
            {t("title")}
          </Link>
          {parent ? (
            <Link href={`/projects/${parent.slug}`} locale={locale} className={buttonClass("secondary", "sm")}>
              <Layers className="size-4" aria-hidden />
              {t("part_of", { name: locale === "es" ? parent.titleEs : parent.title })}
            </Link>
          ) : null}
        </div>

        <div className="bento">
          <ScrollAnimation className="tile col-span-12 flex flex-col gap-8 p-6 md:p-10 lg:col-span-8 lg:p-16">
            <div className="flex flex-wrap items-center gap-2 text-sm text-[var(--text-muted)]">
              <span>{project.year}</span>
              <span>{t(`category.${project.category}` as never)}</span>
            </div>
            <div className="flex flex-col gap-4">
              <h1 className="font-display text-5xl font-medium leading-[1.04] tracking-tight lg:text-7xl">{title}</h1>
              <p className="max-w-2xl text-base leading-7 text-[var(--text-secondary)] lg:text-lg lg:leading-8">
                {summary}
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              {project.live ? (
                <a href={project.live} target="_blank" rel="noopener noreferrer" className={buttonClass("primary")}>
                  {t("view_live")}
                  <ArrowUpRight className="size-4" aria-hidden />
                </a>
              ) : null}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass(project.live ? "secondary" : "primary")}
              >
                <FolderGit2 className="size-4" aria-hidden />
                {t("view_source")}
              </a>
              {project.apk ? (
                <a href={project.apk} target="_blank" rel="noopener noreferrer" className={buttonClass("secondary")}>
                  <Download className="size-4" aria-hidden />
                  {t("download_apk")}
                </a>
              ) : null}
            </div>
          </ScrollAnimation>

          <ScrollAnimation delay={0.08} className="tile col-span-12 flex flex-col gap-6 p-6 lg:col-span-4 lg:p-8">
            <TileHeading>{t("technical_stack")}</TileHeading>
            <p className="leading-7 text-[var(--text-secondary)]">{architecture}</p>
            <div className="mt-auto flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <TechBadge key={tech}>{tech}</TechBadge>
              ))}
            </div>
          </ScrollAnimation>
        </div>

        {parts.length > 0 ? (
          <section aria-labelledby="ecosystem-title" className="bento">
            <ScrollAnimation className="col-span-12 flex flex-col gap-2 px-2 pt-4">
              <h2 id="ecosystem-title" className="font-display text-2xl font-medium tracking-tight lg:text-3xl">
                {t("parts_title")}
              </h2>
              <p className="leading-7 text-[var(--text-secondary)]">{t("parts_subtitle")}</p>
            </ScrollAnimation>
            {parts.map((part, index) => (
              <ScrollAnimation
                key={part.slug}
                delay={index * 0.08}
                className="col-span-12 md:col-span-6 lg:col-span-4"
              >
                <ProjectCard project={part} locale={locale} viewLabel={t("view_project")} />
              </ScrollAnimation>
            ))}
          </section>
        ) : null}

        {project.gallery.length > 0 ? (
          <ScrollAnimation className="tile p-4 lg:p-6">
            <ProjectGallery images={project.gallery} title={title} />
          </ScrollAnimation>
        ) : null}

        <div className="bento">
          <ScrollAnimation className="tile col-span-12 flex flex-col gap-6 p-6 lg:col-span-7 lg:p-10">
            <TileHeading>{t("problem_solution")}</TileHeading>
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-medium text-[var(--accent)]">{t("problem")}</h3>
              <p className="leading-7 text-[var(--text-secondary)]">{problem}</p>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-medium text-[var(--accent)]">{t("solution")}</h3>
              <p className="leading-7 text-[var(--text-secondary)]">{solution}</p>
            </div>
          </ScrollAnimation>

          <ScrollAnimation delay={0.08} className="tile col-span-12 flex flex-col gap-6 p-6 lg:col-span-5 lg:p-10">
            <TileHeading>{t("main_challenges")}</TileHeading>
            <ItemList items={challenges} />
          </ScrollAnimation>

          <ScrollAnimation className="tile col-span-12 flex flex-col gap-6 p-6 lg:p-10">
            <TileHeading>{t("key_features")}</TileHeading>
            <ItemList items={features} />
          </ScrollAnimation>
        </div>
      </div>
    </article>
  );
}
