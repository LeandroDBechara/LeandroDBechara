import { buttonClass } from "@/components/Button";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { ProjectCard } from "@/components/ProjectCard";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import { SectionHeading } from "@/components/SectionHeading";
import { TechBadge } from "@/components/TechBadge";
import { Link } from "@/lib/i18n/navigation";
import type { AppLocale } from "@/lib/i18n/routing";
import { getExperience } from "@/lib/experience";
import { getFeaturedProjects } from "@/lib/projects";
import { cn } from "@/lib/utils";
import { getTranslations } from "next-intl/server";
import { ArrowRight, ArrowUpRight, Download, GraduationCap, Mail, MapPin } from "lucide-react";
import type { Metadata } from "next";

type HomePageProps = {
  params: Promise<{ locale: AppLocale }>;
};

const skillGroups = {
  data: ["Databricks", "Apache Spark", "PySpark", "Delta Lake", "Unity Catalog", "ETL/ELT", "Medallion"],
  analytics: ["Power BI", "Tableau", "Microsoft Excel", "ArcGIS"],
  languages: ["Python", "SQL", "TypeScript", "JavaScript", "C#", "HTML", "CSS"],
  frontend: ["React", "Next.js", "React Native", "Expo", "Tailwind CSS"],
  backend: ["Node.js", "NestJS", "Prisma", "PostgreSQL", "MySQL", "SQL Server", "Supabase", ".NET"],
  tools: ["Git", "GitHub", "Docker", "Jira", "Postman", "Figma", "Unity"],
} as const;

// Asymmetric bento spans on the 12-column grid (desktop); every tile is full width on mobile.
const skillSpans: Record<keyof typeof skillGroups, string> = {
  data: "md:col-span-6 lg:col-span-7",
  analytics: "md:col-span-6 lg:col-span-5",
  languages: "md:col-span-6 lg:col-span-5",
  frontend: "md:col-span-6 lg:col-span-7",
  backend: "md:col-span-6 lg:col-span-7",
  tools: "md:col-span-6 lg:col-span-5",
};

const projectSpans = ["lg:col-span-7 lg:row-span-2", "md:col-span-6 lg:col-span-5", "md:col-span-6 lg:col-span-5"];

const cvFiles: Record<AppLocale, { href: string; fileName: string }> = {
  es: { href: "/CV-Leandro%20David%20Bechara.pdf", fileName: "CV-Leandro-David-Bechara.pdf" },
  en: { href: "/Resume-Leandro%20David%20Bechara.pdf", fileName: "Resume-Leandro-David-Bechara.pdf" },
};

export async function generateMetadata({
  params,
}: HomePageProps): Promise<Metadata> {
  const { locale } = await params;
  const isSpanish = locale === "es";

  return {
    title: "Leandro David Bechara | Portfolio",
    description: isSpanish
      ? "Ingeniero en Sistemas de Información: ingeniería y análisis de datos y desarrollo full stack. Proyectos, habilidades y contacto."
      : "Information Systems Engineer: data engineering, data analytics and full stack development. Projects, skills and contact.",
  };
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  const t = await getTranslations();
  const featuredProjects = getFeaturedProjects();
  const experience = getExperience();
  const cv = cvFiles[locale];

  return (
    <div>
      {/* Hero bento */}
      <section className="pb-16 pt-8 lg:pb-24 lg:pt-16">
        <div className="container-width bento">
          <ScrollAnimation className="tile col-span-12 flex flex-col justify-between gap-12 p-6 md:p-10 lg:col-span-8 lg:row-span-2 lg:p-16">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-primary)]/60 px-4 py-2 text-sm text-[var(--text-secondary)]">
              <MapPin className="size-4 text-[var(--accent)]" aria-hidden />
              {t("contact.availability")}
            </div>
            <div className="flex flex-col gap-6">
              <h1 className="font-display text-5xl font-medium leading-[1.04] tracking-tight md:text-7xl xl:text-8xl">
                {t("hero.title")}
              </h1>
              <p className="text-lg text-[var(--text-primary)] lg:text-2xl">{t("hero.tagline")}</p>
              <p className="max-w-2xl text-base leading-7 text-[var(--text-secondary)] lg:text-lg lg:leading-8">
                {t("hero.description")}
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a href="#contact" className={buttonClass("primary")}>
                {t("hero.cta_contact")}
                <ArrowRight className="size-4" aria-hidden />
              </a>
              <a
                href={cv.href}
                download={cv.fileName}
                className={buttonClass("secondary")}
              >
                <Download className="size-4" aria-hidden />
                {t("hero.cta_cv")}
              </a>
            </div>
          </ScrollAnimation>

          <ScrollAnimation
            delay={0.08}
            className="tile col-span-12 overflow-hidden md:col-span-6 lg:col-span-4"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://avatars.githubusercontent.com/u/95056685?v=4"
              alt="Leandro David Bechara"
              className="h-80 w-full object-cover grayscale-[40%] lg:h-full lg:min-h-80"
            />
          </ScrollAnimation>

          <ScrollAnimation
            delay={0.16}
            className="tile col-span-12 flex flex-col justify-between gap-8 p-6 md:col-span-6 lg:col-span-4 lg:p-8"
          >
            <div className="flex items-center gap-2 text-sm text-[var(--text-primary)]">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-[var(--accent)] opacity-64 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-[var(--accent)]" />
              </span>
              {t("contact.open_to_work")}
            </div>
            <p className="font-display text-2xl leading-8 tracking-tight text-[var(--text-secondary)]">
              {t("hero.availability_note")}
            </p>
            <a href="mailto:leodbechara@gmail.com" className={buttonClass("secondary", "md", "w-full")}>
              <Mail className="size-4" aria-hidden />
              {t("contact.email")}
            </a>
          </ScrollAnimation>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="section-spacing">
        <div className="container-width">
          <ScrollAnimation>
            <SectionHeading title={t("experience.title")} subtitle={t("experience.subtitle")} />
          </ScrollAnimation>
          <div className="bento">
            <div className="tile col-span-12 p-6 md:p-10 lg:col-span-8">
              <ExperienceTimeline entries={experience} locale={locale} />
            </div>

            {/* .tile sets position: relative (unlayered CSS), so stickiness lives on a wrapper. */}
            <div className="col-span-12 lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
              <ScrollAnimation delay={0.08} className="tile flex flex-col gap-6 p-6 lg:p-8">
                <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                  <GraduationCap className="size-4 text-[var(--accent)]" aria-hidden />
                  {t("experience.education_title")}
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-2xl font-medium tracking-tight">
                    {t("experience.education_degree")}
                  </h3>
                  <p className="text-base text-[var(--text-secondary)]">{t("experience.education_institution")}</p>
                  <p className="text-sm text-[var(--text-muted)]">{t("experience.education_location")}</p>
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="section-spacing">
        <div className="container-width">
          <ScrollAnimation>
            <SectionHeading title={t("skills.title")} subtitle={t("skills.subtitle")} />
          </ScrollAnimation>
          <div className="bento">
            {(Object.keys(skillGroups) as (keyof typeof skillGroups)[]).map((group, index) => (
              <ScrollAnimation
                key={group}
                delay={index * 0.08}
                className={cn("tile col-span-12 flex flex-col gap-6 p-6 lg:p-8", skillSpans[group])}
              >
                <h3 className="font-display text-2xl font-medium tracking-tight">
                  {t(`skills.categories.${group}` as never)}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroups[group].map((tech) => (
                    <TechBadge key={tech}>{tech}</TechBadge>
                  ))}
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <section id="projects" className="section-spacing">
        <div className="container-width">
          <ScrollAnimation>
            <SectionHeading
              title={t("projects.preview_title")}
              subtitle={t("projects.subtitle")}
              action={
                <Link href="/projects" locale={locale} className={buttonClass("secondary", "md", "w-full md:w-auto")}>
                  {t("projects.view_all")}
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              }
            />
          </ScrollAnimation>
          <div className="bento">
            {featuredProjects.map((project, index) => (
              <ScrollAnimation
                key={project.slug}
                delay={index * 0.08}
                className={cn("col-span-12", projectSpans[index])}
              >
                <ProjectCard
                  project={project}
                  locale={locale}
                  viewLabel={t("projects.view_project")}
                  size={index === 0 ? "feature" : "default"}
                />
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section-spacing pb-24 lg:pb-32">
        <div className="container-width bento">
          <ScrollAnimation className="tile col-span-12 flex flex-col justify-between gap-10 overflow-hidden p-6 md:p-10 lg:col-span-8 lg:p-16">
            <div className="flex flex-col gap-4">
              <h2 className="font-display text-4xl font-medium tracking-tight lg:text-7xl">{t("contact.title")}</h2>
              <p className="max-w-xl text-base text-[var(--text-secondary)] lg:text-lg">{t("contact.subtitle")}</p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a href="mailto:leodbechara@gmail.com" className={buttonClass("primary")}>
                <Mail className="size-4" aria-hidden />
                {t("contact.email")}
              </a>
              <a
                href={cv.href}
                download={cv.fileName}
                className={buttonClass("secondary")}
              >
                <Download className="size-4" aria-hidden />
                {t("hero.cta_cv")}
              </a>
            </div>
          </ScrollAnimation>

          <ScrollAnimation delay={0.08} className="tile col-span-12 flex flex-col gap-2 p-4 lg:col-span-4 lg:p-6">
            {[
              { href: "https://github.com/LeandroDBechara", label: "GitHub", detail: "LeandroDBechara" },
              { href: "https://www.linkedin.com/in/leandrodavidbechara", label: "LinkedIn", detail: "leandrodavidbechara" },
              { href: "mailto:leodbechara@gmail.com", label: "Email", detail: "leodbechara@gmail.com" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex items-center justify-between gap-4 rounded-2xl p-4 transition-[background-color,transform] duration-150 hover:bg-[var(--bg-tertiary)] active:scale-[0.98] active:bg-[var(--border)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] lg:p-6"
              >
                <span className="flex min-w-0 flex-col gap-2">
                  <span className="font-display text-2xl tracking-tight">{item.label}</span>
                  <span className="truncate text-sm text-[var(--text-muted)]">{item.detail}</span>
                </span>
                <ArrowUpRight
                  className="size-4 shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent)]"
                  aria-hidden
                />
              </a>
            ))}
          </ScrollAnimation>
        </div>
      </section>
    </div>
  );
}
